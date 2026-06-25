# 08 — Stratégie de montée en charge (100 millions d'utilisateurs)

## 1. Objectifs de capacité

| Métrique | Cible |
|----------|-------|
| Utilisateurs enregistrés | 100 000 000 |
| Utilisateurs actifs / jour (DAU) | ~10–20 M |
| Pic de requêtes | ~500 k req/s |
| Connexions temps réel simultanées | ~5 M WebSocket |
| Latence API (p95) | < 150 ms |
| Disponibilité | 99,99 % (≈ 52 min/an) |

## 2. Principes de scalabilité

1. **Stateless services** : aucune affinité de session ; l'état vit dans Redis/DB.
2. **Scalabilité horizontale** : ajouter des pods/nœuds, pas grossir les machines.
3. **Asynchrone par défaut** : tout ce qui peut être différé passe par Kafka.
4. **Cache à tous les niveaux** : CDN → edge → application → base.
5. **Découplage** : un module saturé n'affecte pas les autres (bulkheads).

## 3. Couche edge & cache

- **CDN mondial** : assets statiques, pages SSG, images optimisées (TTFB < 50 ms).
- **Edge rendering** (Next.js) au plus près de l'utilisateur.
- **Cache applicatif** (Redis) : sessions, profils, feeds, résultats coûteux.
  - Patterns : cache-aside, write-through, TTL + invalidation par événement.
  - **Stampede protection** (single-flight, jitter).

## 4. Données à grande échelle

### PostgreSQL
- **Read replicas** régionales (lecture scalée horizontalement).
- **Sharding** par `user_id` (hash) sur les tables à fort volume (Citus / Vitess-like).
- **Partitionnement** temporel des logs/transactions.
- **Connection pooling** (PgBouncer) pour limiter les connexions.
- **CQRS** : séparer écriture (primaire) et lecture (replicas + projections).

### NoSQL & analytics
- MongoDB **sharded clusters** pour le contenu social/documents.
- **ClickHouse** pour l'analytique (OLAP) à fort débit.
- **Vector DB** scalée pour le RAG/recommandations.

### Recherche
- Elasticsearch en **cluster multi-shards/replicas**, indexation via CDC Kafka.

## 5. Temps réel à 5M connexions

- Couche WebSocket dédiée, **stateless**, derrière un LB compatible WS.
- **Redis Pub/Sub / streams** ou Kafka pour le fan-out entre instances.
- Backpressure, heartbeats, reconnection avec backoff.

## 6. Event-driven & découplage

- **Kafka** partitionné (clé = `user_id`/`tenant_id`) pour le parallélisme.
- Consommateurs scalés par groupe ; **dead-letter queues** pour la résilience.
- **Outbox + CDC (Debezium)** pour propager les changements sans 2PC.

## 7. Autoscaling

| Niveau | Mécanisme | Signal |
|--------|-----------|--------|
| Pods | HPA | CPU/mémoire |
| Pods (event) | KEDA | lag Kafka, longueur de file |
| Nœuds | Cluster Autoscaler | pods en attente |
| Edge | CDN/serverless | trafic |

Pré-scaling planifié pour les pics connus (campagnes, lancements).

## 8. Résilience

- **Multi-région active-active** + bascule automatique (GeoDNS / health checks).
- **Circuit breakers**, **timeouts**, **retries idempotents**, **bulkheads**.
- **Graceful degradation** : si l'IA est saturée, file d'attente + réponse différée ;
  si la recherche tombe, fallback liste statique.
- **Rate limiting** par utilisateur/clé/API pour protéger l'origine.

## 9. Observabilité à l'échelle

- **SLO/SLI** par service (latence, taux d'erreur, saturation) + error budgets.
- Métriques (Prometheus), logs (Loki), traces (Tempo) — **OpenTelemetry**.
- Échantillonnage adaptatif des traces ; dashboards Grafana + alerting.

## 10. Tests de charge

- **k6 / Gatling** : tests de charge et de stress réguliers en staging.
- **Chaos engineering** : pannes injectées (nœud, zone, dépendance).
- **Capacity reviews** trimestrielles basées sur la croissance réelle.

## 11. Feuille de route de scaling

| Phase | Utilisateurs | Priorités |
|-------|--------------|-----------|
| MVP | < 100 k | Monolithe modulaire possible, 1 région |
| Croissance | 100 k – 5 M | Microservices clés, cache, replicas, CDN |
| Scale | 5 M – 50 M | Sharding, multi-région, event-driven complet |
| Hyperscale | 50 M – 100 M+ | Active-active global, cell-based architecture, FinOps avancé |
