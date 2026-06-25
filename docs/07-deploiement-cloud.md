# 07 — Plan de déploiement cloud

## 1. Cible : cloud-native, multi-cloud, multi-région

- Orchestration **Kubernetes** (clusters managés : EKS / AKS / GKE).
- **Multi-région active-active** pour la disponibilité 99,99 %.
- **Multi-cloud** pour la résilience et l'optimisation des coûts (FinOps), via une
  couche d'abstraction (Crossplane / Terraform).

```
            ┌──────────────── Global ────────────────┐
            │   DNS GeoDNS / Anycast  +  CDN  +  WAF  │
            └───────────┬───────────────┬─────────────┘
                        │               │
              ┌─────────▼──────┐ ┌──────▼─────────┐
              │  Région EU     │ │  Région US     │   (active-active)
              │  K8s cluster   │ │  K8s cluster   │
              │  ┌──────────┐  │ │  ┌──────────┐  │
              │  │ ingress  │  │ │  │ ingress  │  │
              │  │ services │  │ │  │ services │  │
              │  │ data*    │  │ │  │ data*    │  │
              │  └──────────┘  │ │  └──────────┘  │
              └────────────────┘ └────────────────┘
   * données : primaire régional + réplication asynchrone inter-région
```

## 2. Infrastructure as Code

- **Terraform** : réseau, clusters, bases managées, buckets, IAM, DNS.
- **Helm** / **Kustomize** : déploiement des services sur Kubernetes.
- **Crossplane** (optionnel) : provisioning cloud déclaratif depuis K8s.
- **Ansible** : configuration des nœuds spécifiques / bootstrap.
- État Terraform distant chiffré + verrouillage ; environnements `dev/staging/prod`.

## 3. CI/CD

```
GitHub Actions / GitLab CI
  build ─► test ─► sécurité (SAST/SCA/IaC) ─► image signée
        ─► push registry ─► ArgoCD (GitOps) ─► déploiement progressif
```

- **GitOps** (ArgoCD/Flux) : l'état désiré vit dans Git, réconciliation automatique.
- **Déploiements progressifs** : canary + blue-green (Argo Rollouts), rollback auto
  sur SLO dégradé.
- **Feature flags** pour découpler déploiement et activation.

## 4. Composants plateforme

| Besoin | Solution |
|--------|----------|
| Ingress / LB | NGINX / Envoy Gateway + cloud LB |
| Service mesh | Istio / Linkerd (mTLS, traffic mgmt) |
| Autoscaling | HPA (CPU/mem), KEDA (event-driven), Cluster Autoscaler |
| Messagerie | Kafka managé (MSK / Confluent) |
| Cache | Redis managé (cluster mode) |
| Bases | PostgreSQL (Aurora/Cloud SQL), MongoDB Atlas |
| Recherche | Elasticsearch / OpenSearch managé |
| Objets | S3 / GCS / Azure Blob (compatible S3) |
| Secrets | Vault / cloud KMS |
| Observabilité | Prometheus + Grafana + Loki + Tempo (OpenTelemetry) |
| CDN/Edge | CloudFront / Cloudflare + Next.js edge |

## 5. Environnements

| Env | But | Données |
|-----|-----|---------|
| `dev` | Développement, branches | Synthétiques |
| `staging` | Préprod, tests E2E/DAST | Anonymisées |
| `prod` | Production multi-région | Réelles, chiffrées |

## 6. Sauvegardes & continuité

- **Backups** automatiques chiffrés (PITR pour PostgreSQL), tests de restauration réguliers.
- **DR** : RPO ≤ 5 min, RTO ≤ 30 min ; bascule régionale automatisée.
- **Chaos engineering** (game days) pour valider la résilience.

## 7. FinOps

- Tags de coûts par service/équipe, budgets et alertes.
- Rightsizing, spot/preemptible pour les charges tolérantes, autoscaling agressif.
- Cache et CDN pour réduire l'egress et la charge origine.
