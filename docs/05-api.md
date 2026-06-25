# 05 — API

UNIPORT expose trois styles d'API complémentaires :

| Style | Usage | Techno |
|-------|-------|--------|
| **REST** | Intégrations externes, webhooks, API publiques monétisées | OpenAPI 3.1 |
| **GraphQL** | Lecture agrégée côté client (BFF fédéré) | Apollo Federation |
| **WebSocket / SSE** | Temps réel (chat IA, notifications, messagerie, logs) | WS / Server-Sent Events |

## 1. Conventions REST

- Base : `https://api.uniport.app/v1`
- Authentification : `Authorization: Bearer <access_token>` (JWT court, 15 min) +
  refresh token (rotation, httpOnly cookie).
- Versionnement par préfixe d'URL (`/v1`, `/v2`).
- Pagination par curseur : `?limit=20&cursor=...` → `{ data, nextCursor }`.
- Erreurs normalisées (RFC 9457 — Problem Details) :

```json
{
  "type": "https://api.uniport.app/errors/validation",
  "title": "Requête invalide",
  "status": 400,
  "detail": "Le champ 'email' est requis.",
  "traceId": "01HV..."
}
```

- Idempotence : header `Idempotency-Key` sur les écritures sensibles (paiements).
- Rate limiting : headers `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `Retry-After`.

## 2. Endpoints principaux (extrait)

### Auth
```
POST   /v1/auth/register           { email, password, fullName }
POST   /v1/auth/login              { email, password } | { webauthn }
POST   /v1/auth/refresh            (cookie) → { accessToken }
POST   /v1/auth/logout
POST   /v1/auth/mfa/verify         { code }
GET    /v1/auth/webauthn/options
POST   /v1/auth/webauthn/verify
```

### Utilisateur
```
GET    /v1/me
PATCH  /v1/me                      { fullName?, locale?, avatarUrl? }
GET    /v1/me/subscription
```

### IA
```
POST   /v1/ai/chat                 { messages, model? }            → SSE stream
POST   /v1/ai/generate/text        { prompt }
POST   /v1/ai/generate/code        { prompt, language }
POST   /v1/ai/generate/image       { prompt, size }
POST   /v1/ai/translate            { text, target }
POST   /v1/ai/summarize            { text | documentId }
POST   /v1/ai/documents/analyze    (multipart: file)
```

### Marketplace
```
GET    /v1/products?category=&cursor=
POST   /v1/products                { title, priceCents, type }
POST   /v1/orders                  { items: [{ productId, quantity }] }
POST   /v1/payments                (Idempotency-Key) { orderId, method }
```

### Recherche universelle
```
GET    /v1/search?q=&types=modules,courses,jobs,products
```

## 3. Exemple GraphQL (BFF fédéré)

```graphql
query Dashboard {
  me {
    id
    fullName
    plan
    stats { aiUsage securityScore activeProjects }
    recommendations { title module slug }
  }
  notifications(first: 5) { edges { node { id title createdAt } } }
}
```

Chaque service publie un sous-graphe ; le gateway compose le schéma fédéré.

## 4. Temps réel

```
WS  /v1/realtime           # multiplexé par canaux
  ├─ ai.chat.<sessionId>   # streaming de tokens
  ├─ notifications.<userId>
  ├─ messages.<conversationId>
  └─ devops.logs.<pipelineId>
```

SSE pour le streaming IA simple :
```
GET /v1/ai/chat   Accept: text/event-stream
```

## 5. API publiques monétisées

- Clés API par projet (`uk_live_...`), quotas par plan, facturation à l'usage.
- Documentation interactive : OpenAPI + portail développeur (`/developers`).
- Webhooks signés (HMAC-SHA256, header `X-UNIPORT-Signature`).

## 6. Sécurité des API

Voir [06 — Sécurité](./06-securite.md) : OAuth2/OIDC, scopes, mTLS interne,
validation stricte (Zod), protection injection/XSS/CSRF, WAF, rate-limiting.
