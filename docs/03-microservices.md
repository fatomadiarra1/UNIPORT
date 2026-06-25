# 03 — Architecture microservices

## 1. Principes

- **Un service = un domaine métier** (bounded context, DDD).
- **Database per service** : pas de partage de schéma.
- Communication **synchrone** (gRPC/REST/GraphQL) pour les requêtes, **asynchrone**
  (Kafka) pour les événements et l'intégration.
- **Contrats** versionnés (OpenAPI / GraphQL SDL / Avro pour les events).

## 2. Catalogue de services

| Service | Responsabilité | Store principal | Événements émis |
|---------|----------------|-----------------|------------------|
| `auth-service` | Identité, sessions, MFA, WebAuthn, OAuth/OIDC | PostgreSQL + Redis | `user.registered`, `user.login` |
| `user-profile-service` | Profils, préférences, RBAC/ABAC | PostgreSQL | `profile.updated` |
| `ai-orchestrator` | Routage vers modèles (LLM, image, audio), RAG, quotas | Redis + Vector DB | `ai.completion`, `ai.quota.exceeded` |
| `dev-web-service` | Projets, éditeur, build, templates | MongoDB + S3 | `project.built`, `deploy.requested` |
| `dev-mobile-service` | Générateur d'apps, builds mobiles | MongoDB + S3 | `mobile.build.done` |
| `devops-service` | Pipelines CI/CD, déploiements, IaC | PostgreSQL | `pipeline.completed` |
| `cloud-service` | Provisioning multi-cloud, ressources | PostgreSQL | `resource.provisioned` |
| `security-service` | SOC, audit, conformité, détection anomalies | Elasticsearch + PostgreSQL | `security.alert` |
| `data-science-service` | Notebooks, jobs ML/DL | PostgreSQL + S3 | `job.completed` |
| `learning-service` | Cours, quiz, certifications, parcours | PostgreSQL + MongoDB | `course.completed`, `certificate.issued` |
| `jobs-service` | Offres, candidatures, CV IA | PostgreSQL + Elasticsearch | `application.submitted` |
| `marketplace-service` | Produits, panier, commandes, avis | PostgreSQL | `order.placed` |
| `payment-service` | Paiements, abonnements, payouts | PostgreSQL (ledger) | `payment.captured`, `subscription.renewed` |
| `finance-service` | Comptes, épargne, budgets | PostgreSQL | `transaction.created` |
| `health-service` | Suivi santé, rendez-vous, dossiers | PostgreSQL (chiffré) | `appointment.booked` |
| `travel-service` | Vols, hôtels, itinéraires | PostgreSQL + Redis | `booking.confirmed` |
| `social-service` | Fil, posts, groupes, messagerie | MongoDB + Redis | `post.created`, `message.sent` |
| `media-service` | Streaming, podcasts, transcodage | S3 + CDN | `media.published` |
| `news-service` | Agrégation, résumés IA, flux | MongoDB + Elasticsearch | `article.ingested` |
| `storage-service` | Cloud personnel, fichiers chiffrés | S3 + PostgreSQL | `file.uploaded` |
| `documents-service` | Édition collaborative, signatures | MongoDB (CRDT) + S3 | `document.signed` |
| `search-service` | Recherche universelle | Elasticsearch | — |
| `notification-service` | Notifications, e-mail, push, in-app | Redis + Kafka | `notification.sent` |
| `analytics-service` | Métriques produit, recommandations | ClickHouse / data lake | — |

Services transverses : `api-gateway`, `graphql-gateway` (BFF), `config-service`,
`audit-service`, `media-cdn`.

## 3. Communication

### Synchrone
- **Client → Gateway → BFF (GraphQL fédéré)** pour la lecture agrégée.
- **Service → Service** via **gRPC** (faible latence) ou REST interne.

### Asynchrone (Kafka)
- Topics par domaine (`user.*`, `payment.*`, `ai.*`…).
- **Outbox pattern** : chaque service écrit l'événement dans une table outbox dans
  la même transaction, un connecteur (Debezium) publie vers Kafka.
- **Sagas** pour les processus multi-services (ex. commande → paiement → livraison).

### Exemple de saga — Achat marketplace
```
order.placed ─► payment-service (réserve les fonds)
   ├─ payment.captured ─► marketplace-service (confirme la commande)
   │                         └─ order.confirmed ─► notification-service
   └─ payment.failed   ─► marketplace-service (annule) ─► order.cancelled
```

## 4. Résilience & observabilité

- **Service mesh** (Istio/Linkerd) : mTLS, retries, circuit breakers, traffic split.
- **OpenTelemetry** : traces distribuées, métriques, logs corrélés (trace-id).
- **Health checks** (`/healthz`, `/readyz`) + probes Kubernetes.
- **Idempotency keys** sur les écritures sensibles (paiements).

## 5. Découpage des équipes (Conway)

Chaque squad possède 1 à 3 services (« you build it, you run it »), avec ownership
complet : code, CI/CD, on-call, SLO.
