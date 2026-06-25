# UNIPORT — Documentation technique

> **« Un seul portail. Un monde de possibilités. »**
> La plateforme numérique universelle.

Cette documentation rassemble les **livrables d'ingénierie** d'UNIPORT : analyse
fonctionnelle, architecture, sécurité, base de données, API, déploiement cloud et
stratégie de montée en charge pour 100 millions d'utilisateurs.

## Sommaire

| # | Document | Contenu |
|---|----------|---------|
| 01 | [Analyse fonctionnelle](./01-analyse-fonctionnelle.md) | Vision, personas, modules, user stories, périmètre |
| 02 | [Architecture globale](./02-architecture-globale.md) | Vue d'ensemble, couches, flux, choix technologiques |
| 03 | [Architecture microservices](./03-microservices.md) | Découpage en services, communication, event-driven |
| 04 | [Schéma de base de données](./04-schema-base-de-donnees.md) | Modèle de données, polyglot persistence |
| 05 | [API](./05-api.md) | Conventions REST / GraphQL / WebSocket, exemples |
| 06 | [Sécurité](./06-securite.md) | Zero-Trust, chiffrement, IAM, conformité |
| 07 | [Déploiement cloud](./07-deploiement-cloud.md) | Kubernetes, IaC, CI/CD, multi-cloud |
| 08 | [Scalabilité 100M utilisateurs](./08-scalabilite-100M.md) | Capacity planning, cache, sharding, CDN |
| 09 | [Arborescence du projet](./09-arborescence.md) | Structure monorepo cible |
| 10 | [Documentation utilisateur](./10-guide-utilisateur.md) | Prise en main de la plateforme |

## État de l'implémentation

| Couche | Statut | Détail |
|--------|--------|--------|
| Design system | ✅ Implémenté | Palette UNIPORT, glassmorphism, animations |
| Landing page | ✅ Implémenté | Hero, recherche universelle, écosystème, IA, actualités, tarifs |
| Dashboard | ✅ Implémenté | Sidebar 21 modules, zone centrale, zone droite |
| Pages modules | ✅ Implémenté | 19 modules + démos interactives (IA, code, SOC) |
| Auth (UI) | ✅ Implémenté | Connexion, social login, WebAuthn (UI) |
| Backend / microservices | 📝 Spécifié | Documenté ici, à implémenter itérativement |
| IA générative réelle | 📝 Spécifié | Démos UI prêtes, intégration modèles à venir |

> La présente itération livre une **fondation frontend premium réelle et fonctionnelle**
> ainsi que la **spécification complète** du back-end et de l'infrastructure. Les services
> back-end sont conçus pour être ajoutés module par module sans refonte.
