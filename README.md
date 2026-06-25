# UNIPORT

> **« Un seul portail. Un monde de possibilités. »**
>
> La plateforme numérique universelle : IA, développement web & mobile, DevOps,
> cloud, cybersécurité, data science, formation, emploi, marketplace, finance,
> santé, voyage, réseau social, divertissement, actualités, stockage et gestion
> documentaire — réunis dans une expérience unique, rapide et sécurisée.

## Aperçu

- **Landing page premium** : hero animé, recherche universelle, assistant IA,
  écosystème de 20+ modules, actualités, tarifs.
- **Dashboard futuriste** : barre latérale des 21 modules, zone centrale (stats,
  graphe d'activité, recommandations IA, accès rapide) et zone droite
  (notifications, messages, suggestions IA, calendrier, activité).
- **19 pages de modules** générées statiquement, avec démos interactives (chat IA,
  éditeur de code, SOC).
- **Auth UI** : e-mail, OAuth (Google/GitHub), WebAuthn.

## Design system

| Rôle | Couleur |
|------|---------|
| Fond principal | `#050816` |
| Fond secondaire | `#0F172A` |
| Primaire (cyan) | `#00E5FF` |
| Secondaire (vert) | `#00FF99` |
| Texte | `#FFFFFF` |

Effets : glassmorphism, dégradés premium, particules, animations fluides
(Framer Motion), micro-interactions, cartes interactives, responsive.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Framer Motion · Recharts · shadcn/ui.

## Démarrage

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # build de production
```

Routes principales : `/` (landing), `/dashboard`, `/dashboard/<module>`,
`/auth/login`.

## Documentation

Les livrables d'ingénierie (analyse fonctionnelle, architecture, microservices,
schéma BDD, API, sécurité, déploiement cloud, scalabilité 100M utilisateurs)
sont dans [`docs/`](./docs/README.md).
