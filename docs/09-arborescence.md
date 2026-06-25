# 09 — Arborescence du projet

## 1. Implémentation actuelle (frontend Next.js)

```
UNIPORT/
├── app/
│   ├── layout.tsx              # Layout racine, fonts, métadonnées UNIPORT
│   ├── globals.css             # Design system UNIPORT (couleurs, glassmorphism, animations)
│   ├── page.tsx                # Landing page (hero, écosystème, IA, actualités, tarifs)
│   ├── auth/
│   │   └── login/page.tsx      # Connexion (e-mail, OAuth, WebAuthn — UI)
│   └── dashboard/
│       ├── layout.tsx          # Shell dashboard (sidebar + topbar + zone droite)
│       ├── page.tsx            # Tableau de bord (stats, graphe, reco IA, accès rapide)
│       └── [slug]/page.tsx     # Pages des 19 modules (génération statique)
├── components/
│   ├── uniport/                # Composants landing
│   │   ├── logo.tsx
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── universal-search.tsx
│   │   ├── trending.tsx
│   │   ├── ecosystem.tsx
│   │   ├── ai-spotlight.tsx
│   │   ├── stats.tsx
│   │   ├── news.tsx
│   │   ├── pricing.tsx
│   │   ├── cta.tsx
│   │   ├── section-heading.tsx
│   │   └── site-footer.tsx
│   ├── dashboard/              # Composants dashboard
│   │   ├── shell.tsx
│   │   ├── sidebar.tsx
│   │   ├── topbar.tsx
│   │   ├── right-rail.tsx
│   │   └── module-view.tsx     # Vue module + démos (chat IA, éditeur, SOC)
│   ├── ui/                     # Primitives (shadcn/ui)
│   ├── particles-background.tsx
│   └── theme-provider.tsx
├── lib/
│   ├── modules.ts              # Source de vérité des 21 modules
│   └── utils.ts
├── hooks/
├── public/
├── docs/                       # Livrables d'ingénierie (ce dossier)
└── package.json
```

## 2. Arborescence cible (monorepo full-stack)

```
uniport/
├── apps/
│   ├── web/                    # Front Next.js (actuel)
│   ├── mobile/                 # App mobile (React Native / Expo)
│   └── developers/             # Portail développeur (API publiques)
├── services/                   # Microservices (un dossier par service)
│   ├── auth-service/
│   ├── user-profile-service/
│   ├── ai-orchestrator/
│   ├── dev-web-service/
│   ├── devops-service/
│   ├── cloud-service/
│   ├── security-service/
│   ├── learning-service/
│   ├── jobs-service/
│   ├── marketplace-service/
│   ├── payment-service/
│   ├── notification-service/
│   ├── search-service/
│   └── ...
├── packages/                   # Code partagé
│   ├── ui/                     # Design system partagé
│   ├── config/                 # tsconfig, eslint, tailwind
│   ├── sdk/                    # Client API typé
│   ├── contracts/              # OpenAPI / GraphQL SDL / Avro
│   └── observability/          # OpenTelemetry, logger
├── gateways/
│   ├── api-gateway/            # Kong/Envoy config
│   └── graphql-gateway/        # BFF Apollo Federation
├── infra/
│   ├── terraform/              # IaC (réseau, clusters, bases)
│   ├── helm/                   # Charts par service
│   ├── k8s/                    # Manifests / kustomize
│   └── argocd/                 # GitOps
├── .github/workflows/          # CI/CD (build, test, sécurité, déploiement)
├── docs/                       # Documentation (ce dossier)
└── turbo.json / pnpm-workspace.yaml
```

> L'app `web/` actuelle est conçue pour migrer telle quelle dans `apps/web/` lors
> du passage au monorepo, sans réécriture.
