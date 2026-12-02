# Postman Enterprise API Framework

**Author: Tihomir Lazarevski | Version 1.0.0**

A reproducible API QA portfolio project using Postman Collection v2.1, Newman and a local synthetic commerce API.

## Quick start
Requires Node.js 22+ and npm. Run `npm install`, `npm run test:unit`, then `npm test`. The runner starts and stops the local server automatically on port 8766. Reports are saved in timestamped folders under `reports/` (HTML, JSON, JUnit). Nonzero exit indicates runner or assertion failure.

## Postman GUI
Import `collections/enterprise.postman_collection.json` and `environments/local.postman_environment.json`. Select Local demo, run `npm start` in a terminal, then use Collection Runner with `data/search.json`. Stop the server before running `npm test`.

## Coverage
17 requests across health, login, catalog, search, authorization, order validation and negative routes. Three data iterations yield 51 planned request executions and 174 planned assertions. Token correlation, JSON Schema, status, content type and latency checks are included. The 2-second latency threshold is illustrative, not a load benchmark.

## Architecture
```mermaid
flowchart LR
 A[Postman / Newman] --> B[Local demo API]
 C[Environment and data] --> A
 A --> D[HTML / JSON / JUnit]
 E[GitHub Actions] --> A
```

## Limitations
Stateless synthetic API, fixed demo credentials, no real payments or persistence. Authorization checks are examples, not a security audit. Only test authorized targets. Newman dependencies and hosted CI require validation. No real production claims.
