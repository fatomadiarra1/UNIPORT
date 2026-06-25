# 01 — Analyse fonctionnelle

## 1. Vision

UNIPORT est une **plateforme numérique universelle** : un point d'entrée unique
(« super-app » web) regroupant les principaux usages numériques professionnels et
personnels — IA, développement, cloud, cybersécurité, data, formation, emploi,
marketplace, finance, santé, voyage, réseau social, divertissement, actualités,
stockage et gestion documentaire.

**Proposition de valeur**

- Un seul compte, une seule identité, une seule expérience pour tous les usages.
- Une IA transversale qui assiste l'utilisateur dans chaque module.
- Une sécurité de niveau entreprise (Zero-Trust) par défaut.
- Une UX premium, rapide (< 2 s) et cohérente.

## 2. Personas

| Persona | Besoin principal | Modules clés |
|---------|------------------|--------------|
| **Développeur / Étudiant tech** | Apprendre, coder, déployer | IA, Dev Web/Mobile, DevOps, Formation |
| **Entreprise / Équipe** | Sécurité, cloud, collaboration | Cloud, Cybersécurité, Documents, Data |
| **Freelance / Créateur** | Vendre, se faire connaître, gérer | Marketplace, Emploi, Finance, Réseau social |
| **Grand public** | Productivité, vie quotidienne | Santé, Voyage, Finance, Actualités, Divertissement |

## 3. Modules fonctionnels (21)

Voir `lib/modules.ts` pour la source de vérité (slug, libellé, fonctionnalités, stats).

1. 🏠 Tableau de bord — vue unifiée, stats, recommandations IA, accès rapide
2. 🤖 Intelligence Artificielle — chat, génération texte/code/image/vidéo/audio, traduction, résumé, analyse documentaire
3. 💻 Développement Web — éditeur en ligne, génération IA, débogage, templates, déploiement
4. 📱 Développement Mobile — générateur d'apps, simulateur, publication stores
5. ⚙️ DevOps — pipelines CI/CD, monitoring, logs, IaC, assistant IA
6. ☁️ Cloud Computing — VM, conteneurs, stockage, CDN, multi-cloud
7. 🔐 Cybersécurité — SOC, audit conformité, détection d'anomalies IA, labs CTF
8. 📊 Data Science — notebooks, ML/DL, dashboards, rapports IA
9. 🎓 Formation — cours, certifications, quiz, parcours, mentorat
10. 💼 Emploi — offres, freelance, CV IA, portfolio, préparation entretiens
11. 🛒 Marketplace — produits, services, templates, API monétisées
12. 💰 Finance — comptes, épargne, budgets, investissements, insights IA
13. 🏥 Santé — suivi, téléconsultation, dossier médical
14. ✈️ Voyage — vols, hôtels, itinéraires IA
15. 🌐 Réseau Social — fil, communautés, messagerie, groupes
16. 🎬 Divertissement — vidéos, podcasts, musique, jeux
17. 📰 Actualités — flux mondial, tendances, résumés IA
18. 📁 Cloud Personnel — stockage chiffré, partage, sync
19. 📄 Documents — édition collaborative, signatures, organisation IA
20. ⚙️ Paramètres — profil, sécurité MFA/WebAuthn, facturation
21. (Recherche universelle + Assistant IA transversaux)

## 4. User stories prioritaires (MVP)

- *En tant qu'utilisateur*, je me connecte via e-mail, OAuth ou WebAuthn et j'accède à un dashboard unifié.
- *En tant qu'utilisateur*, je lance une recherche universelle qui m'amène au bon module ou déclenche l'IA.
- *En tant que développeur*, j'écris du code dans l'éditeur en ligne et je le déploie.
- *En tant qu'apprenant*, je suis un cours et j'obtiens une certification.
- *En tant que vendeur*, je publie un produit sur la marketplace et reçois des paiements.
- *En tant qu'admin sécurité*, je consulte le SOC et reçois des alertes d'anomalies IA.

## 5. Exigences non-fonctionnelles

| Domaine | Exigence |
|--------|----------|
| Performance | TTFB < 200 ms (edge), LCP < 2 s, Lighthouse > 95 |
| Disponibilité | 99,99 % (multi-AZ, multi-région) |
| Sécurité | Zero-Trust, TLS 1.3, AES-256, Argon2id, MFA/WebAuthn |
| Scalabilité | 100M utilisateurs, 10M+ utilisateurs actifs/jour |
| Accessibilité | WCAG 2.1 AA |
| i18n | Multilingue (FR par défaut), RTL ready |
| Observabilité | Logs, métriques, traces (OpenTelemetry), SIEM |

## 6. Périmètre de l'itération actuelle

✅ Frontend premium (landing + dashboard + 19 pages modules + auth UI)
✅ Design system, animations, responsive
📝 Backend, IA réelle, paiements : **spécifiés** et livrés itérativement.
