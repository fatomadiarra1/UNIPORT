# 06 — Sécurité (DevSecOps & Zero-Trust)

## 1. Principes directeurs

- **Zero-Trust** : « never trust, always verify ». Chaque requête est authentifiée
  et autorisée, y compris en interne (mTLS service-to-service).
- **Secure by Design** : sécurité intégrée dès la conception, pas en option.
- **Defense in depth** : plusieurs couches indépendantes.
- **Least privilege** : permissions minimales (RBAC + ABAC).

## 2. Chiffrement

| Donnée | Protection |
|--------|-----------|
| En transit | **TLS 1.3** partout (edge + interne mTLS) |
| Au repos | **AES-256** (disques, bases, S3 SSE-KMS) |
| Mots de passe | **Argon2id** (memory-hard, salt unique) |
| Secrets | Vault / KMS, rotation automatique, jamais en clair dans le code |
| Données santé / finance | Chiffrement applicatif par champ + clés dédiées |

## 3. Identité & accès (IAM)

- **OAuth2 + OpenID Connect** (Google, GitHub, SSO entreprise).
- **JWT** courts (15 min) + **refresh tokens** rotatifs (httpOnly, SameSite=strict).
- **MFA** (TOTP) et **WebAuthn / Passkeys** (phishing-resistant).
- **RBAC** (rôles) + **ABAC** (attributs : plan, organisation, ressource) pour des
  permissions granulaires (`module:action`).
- Politique de session : révocation, détection d'appareils, géo-anomalies.

## 4. Protections applicatives

| Menace | Contre-mesure |
|--------|---------------|
| XSS | CSP stricte, échappement, pas de `dangerouslySetInnerHTML` non contrôlé |
| CSRF | Tokens anti-CSRF + SameSite cookies |
| Injection SQL | Requêtes paramétrées / ORM, validation Zod |
| SSRF | Allow-list des destinations, blocage métadonnées cloud |
| Brute force | Rate limiting + lockout progressif + CAPTCHA adaptatif |
| DDoS | WAF + CDN + rate limiting distribué (Redis) |
| Dépendances | SCA (Dependabot/Snyk), versions ≥ 7 jours, lockfile |

**En-têtes de sécurité** : `Content-Security-Policy`, `Strict-Transport-Security`,
`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.

## 5. Périmètre réseau

- **WAF** (filtrage L7), **IDS/IPS** (détection/prévention d'intrusion).
- **Service mesh** (mTLS, mutual auth, policies réseau Kubernetes — deny by default).
- Segmentation : VPC privés, sous-réseaux par tier, bastion + accès JIT.

## 6. Détection & réponse

- **SIEM** : centralisation des logs (auth, accès, réseau, application).
- **Détection d'anomalies par IA** : scoring comportemental (UEBA), alertes SOC.
- **Audit log** append-only (cf. [04 — BDD](./04-schema-base-de-donnees.md)),
  immuable et horodaté.
- **Runbooks** d'incident + plan de réponse (containment, eradication, recovery).

## 7. DevSecOps (sécurité dans le pipeline)

```
commit ─► pre-commit (secrets scan, lint)
       ─► CI: SAST (CodeQL) + SCA (deps) + IaC scan (tfsec) + tests
       ─► build image ─► scan image (Trivy) + signature (cosign/SLSA)
       ─► déploiement ─► DAST (ZAP) en staging ─► policies admission (OPA/Kyverno)
       ─► runtime: monitoring, eBPF, détection anomalies
```

- **Shift-left** : la sécurité échoue le build (gates bloquants).
- **Supply chain** : SBOM, provenance SLSA, images signées, registry privé.
- **Secrets** : détection (gitleaks), interdiction de commit, rotation.

## 8. Conformité

- **RGPD** : consentement, droit à l'effacement, portabilité, registre des traitements.
- **Chiffrement / rétention** par catégorie de données.
- Cadres visés : **ISO 27001**, **SOC 2**, et pour la finance/santé des contrôles
  renforcés (PCI-DSS pour les paiements, exigences santé locales).
- Tests d'intrusion réguliers + programme de **bug bounty**.
