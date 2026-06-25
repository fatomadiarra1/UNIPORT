# 02 — Architecture globale

## 1. Vue d'ensemble

UNIPORT suit une architecture **cloud-native, microservices, event-driven**,
exposée derrière un **API Gateway** et un **BFF** (Backend-For-Frontend), avec un
**front Next.js** déployé sur l'edge.

```
                          ┌─────────────────────────────┐
        Utilisateurs ───► │   CDN / WAF / Edge (global)  │
                          └──────────────┬──────────────┘
                                         │ TLS 1.3
                          ┌──────────────▼──────────────┐
                          │  Front Next.js (App Router)  │  SSR/SSG/Edge + RSC
                          └──────────────┬──────────────┘
                                         │
                          ┌──────────────▼──────────────┐
                          │   API Gateway (Kong/Envoy)   │  authn, rate-limit, routing
                          └──────────────┬──────────────┘
                          ┌──────────────▼──────────────┐
                          │     BFF / GraphQL Gateway    │  agrégation, schéma fédéré
                          └──────────────┬──────────────┘
        ┌───────────────┬───────────────┼───────────────┬───────────────┐
        ▼               ▼               ▼               ▼               ▼
  ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐
  │  Auth /  │   │   IA /   │   │  DevOps  │   │ Market-  │   │  ... 1 service │
  │   IAM    │   │ Inference│   │  / Cloud │   │  place   │   │  par domaine   │
  └────┬─────┘   └────┬─────┘   └────┬─────┘   └────┬─────┘   └────────────────┘
       │              │              │              │
       └──────────────┴──────┬───────┴──────────────┘
                             ▼
                  ┌────────────────────┐
                  │  Event Bus (Kafka) │  ◄── communication asynchrone
                  └─────────┬──────────┘
        ┌──────────┬────────┼────────────┬─────────────┐
        ▼          ▼        ▼            ▼             ▼
  PostgreSQL    MongoDB   Redis    Elasticsearch   S3-compatible
  (relationnel) (docs)   (cache)   (recherche)     (objets/fichiers)
```

## 2. Couches

| Couche | Rôle | Technologies |
|--------|------|--------------|
| **Edge / Delivery** | Diffusion globale, cache, sécurité périmètre | CDN, WAF, TLS 1.3 |
| **Présentation** | UI, rendu hybride, RSC | Next.js 16, React 19, TypeScript, Tailwind v4, Framer Motion |
| **Gateway** | Routage, authn/z, rate-limit, observabilité | Kong / Envoy / API Gateway |
| **BFF / Agrégation** | Schéma GraphQL fédéré, orchestration | NestJS, Apollo Federation |
| **Services métier** | Logique de chaque domaine | NestJS / Node.js, microservices |
| **Messagerie** | Événements, découplage, sagas | Kafka / NATS |
| **Données** | Polyglot persistence | PostgreSQL, MongoDB, Redis, Elasticsearch, S3 |
| **Plateforme** | Orchestration, IaC, CI/CD, observabilité | Kubernetes, Terraform, GitHub Actions, OpenTelemetry |

## 3. Choix technologiques (et justification)

- **Next.js (App Router + RSC)** : SSR/SSG/edge, excellent SEO et performance, streaming UI.
- **NestJS** : structure modulaire, DI, microservices et GraphQL first-class.
- **GraphQL fédéré** côté lecture client + **REST** pour les intégrations externes + **WebSocket** pour le temps réel.
- **Kafka** : épine dorsale event-driven (notifications, analytics, sagas, audit).
- **Polyglot persistence** : chaque service possède son store adapté (DB per service).
- **Kubernetes** : scalabilité horizontale, autoscaling (HPA/KEDA), résilience.

## 4. Patterns d'architecture

- **Database per service** + **Saga** (orchestration/chorégraphie) pour la cohérence distribuée.
- **CQRS + Event Sourcing** sur les domaines à fort débit (notifications, activité, paiements).
- **API Gateway + BFF** pour découpler le front des services.
- **Outbox pattern** pour la publication fiable d'événements.
- **Circuit breaker / retry / bulkhead** (resilience) via service mesh (Istio/Linkerd).
- **Feature flags** et **canary/blue-green** pour livraisons progressives.

## 5. Diagramme de contexte (C4 — niveau 1)

```
[Utilisateur] ──► [UNIPORT Web] ──► [UNIPORT Platform (microservices)]
                                          │
        ┌─────────────────────────────────┼───────────────────────────┐
        ▼                                 ▼                           ▼
 [Fournisseurs IA]              [Clouds AWS/Azure/GCP]        [Prestataires paiement]
 (LLM, image, audio)            (compute, stockage)           (PSP, KYC)
```

Voir [03 — Microservices](./03-microservices.md) pour le découpage détaillé.
