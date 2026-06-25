# 04 — Schéma de base de données

## 1. Stratégie : polyglot persistence

| Store | Usage |
|-------|-------|
| **PostgreSQL** | Données relationnelles transactionnelles (users, commandes, paiements, finance) |
| **MongoDB** | Documents flexibles (posts sociaux, projets de code, articles) |
| **Redis** | Cache, sessions, files d'attente, rate-limiting, pub/sub temps réel |
| **Elasticsearch** | Recherche full-text et recherche universelle |
| **Vector DB** (pgvector / Qdrant) | Embeddings pour RAG et recommandations IA |
| **ClickHouse** | Analytics, métriques produit (OLAP) |
| **S3-compatible** | Fichiers, médias, artefacts de build |

**Database per service** : les schémas ci-dessous sont logiques ; chaque service
possède physiquement sa base.

## 2. Schéma relationnel cœur (PostgreSQL)

```sql
-- ===== IAM =====
CREATE TABLE users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           CITEXT UNIQUE NOT NULL,
  password_hash   TEXT,                      -- Argon2id (NULL si SSO only)
  full_name       TEXT NOT NULL,
  avatar_url      TEXT,
  status          TEXT NOT NULL DEFAULT 'active',  -- active | suspended | deleted
  mfa_enabled     BOOLEAN NOT NULL DEFAULT false,
  plan            TEXT NOT NULL DEFAULT 'free',     -- free | premium | enterprise
  locale          TEXT NOT NULL DEFAULT 'fr',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE credentials_webauthn (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  credential_id BYTEA NOT NULL,
  public_key    BYTEA NOT NULL,
  counter       BIGINT NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE sessions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  refresh_token_hash TEXT NOT NULL,
  ip            INET,
  user_agent    TEXT,
  expires_at    TIMESTAMPTZ NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ===== RBAC / ABAC =====
CREATE TABLE roles (
  id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name  TEXT UNIQUE NOT NULL                  -- admin | member | enterprise_admin ...
);
CREATE TABLE permissions (
  id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code  TEXT UNIQUE NOT NULL                  -- module:action  ex: cloud:deploy
);
CREATE TABLE role_permissions (
  role_id       UUID REFERENCES roles(id) ON DELETE CASCADE,
  permission_id UUID REFERENCES permissions(id) ON DELETE CASCADE,
  PRIMARY KEY (role_id, permission_id)
);
CREATE TABLE user_roles (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role_id UUID REFERENCES roles(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_id)
);

-- ===== Abonnements & monétisation =====
CREATE TABLE subscriptions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID NOT NULL REFERENCES users(id),
  plan         TEXT NOT NULL,                 -- premium | enterprise
  status       TEXT NOT NULL,                 -- active | canceled | past_due
  current_period_end TIMESTAMPTZ NOT NULL,
  provider     TEXT NOT NULL,                 -- stripe | ...
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ===== Marketplace =====
CREATE TABLE products (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id   UUID NOT NULL REFERENCES users(id),
  title       TEXT NOT NULL,
  description TEXT,
  price_cents BIGINT NOT NULL,
  currency    TEXT NOT NULL DEFAULT 'EUR',
  type        TEXT NOT NULL,                  -- digital | service | template | api
  status      TEXT NOT NULL DEFAULT 'published',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE orders (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id    UUID NOT NULL REFERENCES users(id),
  total_cents BIGINT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'pending', -- pending | paid | refunded | canceled
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE order_items (
  order_id    UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id  UUID REFERENCES products(id),
  quantity    INT NOT NULL DEFAULT 1,
  unit_cents  BIGINT NOT NULL,
  PRIMARY KEY (order_id, product_id)
);

-- ===== Paiements (ledger append-only) =====
CREATE TABLE payments (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id      UUID REFERENCES orders(id),
  user_id       UUID NOT NULL REFERENCES users(id),
  amount_cents  BIGINT NOT NULL,
  currency      TEXT NOT NULL,
  status        TEXT NOT NULL,                -- authorized | captured | failed | refunded
  idempotency_key TEXT UNIQUE NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ===== Formation =====
CREATE TABLE courses (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title     TEXT NOT NULL,
  level     TEXT,
  category  TEXT,
  published BOOLEAN NOT NULL DEFAULT true
);
CREATE TABLE enrollments (
  user_id     UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID REFERENCES courses(id) ON DELETE CASCADE,
  progress    NUMERIC(5,2) NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, course_id)
);
CREATE TABLE certificates (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   UUID NOT NULL REFERENCES users(id),
  course_id UUID NOT NULL REFERENCES courses(id),
  issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  hash      TEXT NOT NULL                     -- vérifiable
);

-- ===== Audit / sécurité =====
CREATE TABLE audit_log (
  id         BIGSERIAL PRIMARY KEY,
  user_id    UUID,
  action     TEXT NOT NULL,
  resource   TEXT,
  ip         INET,
  metadata   JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_user ON audit_log (user_id, created_at DESC);
CREATE INDEX idx_products_seller ON products (seller_id);
CREATE INDEX idx_orders_buyer ON orders (buyer_id, created_at DESC);
```

## 3. Exemples de documents (MongoDB)

```jsonc
// social-service : post
{
  "_id": "ObjectId",
  "authorId": "uuid",
  "content": "Bienvenue sur UNIPORT 🚀",
  "media": ["s3://posts/abc.jpg"],
  "likes": 128,
  "comments": [{ "userId": "uuid", "text": "🔥", "at": "ISODate" }],
  "createdAt": "ISODate"
}

// dev-web-service : projet
{
  "_id": "ObjectId",
  "ownerId": "uuid",
  "name": "api-users",
  "stack": ["nestjs", "postgres"],
  "files": [{ "path": "src/main.ts", "blobRef": "s3://..." }],
  "lastBuild": { "status": "success", "at": "ISODate" }
}
```

## 4. Recherche & vecteurs

- **Elasticsearch** : index par domaine (`products`, `courses`, `jobs`, `news`),
  alimenté par les événements Kafka (CDC).
- **Vector DB** : embeddings de documents/contenus pour le RAG de l'assistant IA
  et les recommandations personnalisées.

## 5. Stratégie de partitionnement

- **Sharding** par `user_id` (hash) sur les tables à fort volume (`audit_log`,
  `payments`, activité sociale) — voir [08 — Scalabilité](./08-scalabilite-100M.md).
- **Partitions temporelles** (par mois) pour les logs et l'analytique.
- **Read replicas** régionales pour la lecture à faible latence.
