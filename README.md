# Media Encoding Observability Portal

A Netflix-inspired media encoding observability platform built as a full-stack portfolio project with React, TypeScript, GraphQL, Java, and PostgreSQL.

The portal translates complex encoding workflows into an operator-friendly UI for monitoring workflow orchestration, codec experiments, queue health, API performance, and incident response.

## What It Shows

- React and TypeScript developer portal with a polished dark operations dashboard.
- Workflow orchestration view for ingest, probe, encode, quality gate, package, and publish stages.
- A/B testing controls for codec ladder experiments and rollout guardrails.
- GraphQL schema for encoding health, workflow runs, experiment guardrails, codec telemetry, and incidents.
- Java Spring Boot GraphQL API skeleton with representative query and mutation resolvers.
- PostgreSQL schema and seed data for workflow, experiment, telemetry, and incident entities.
- Docker Compose stack for PostgreSQL and the Java API.
- GitHub Actions CI for the portal and API.

## Repository Structure

```text
apps/portal              React + TypeScript + Vite frontend
services/api             Java Spring Boot GraphQL service
packages/contracts       Shared GraphQL schema contract
infra/postgres           PostgreSQL schema and seed data
.github/workflows        CI pipeline
```

## Run The Portal

```bash
npm install
npm run dev
```

The frontend runs from `apps/portal` through the root npm scripts.

## Build The Portal

```bash
npm run build
```

## Run The Backend Stack

```bash
docker compose up --build
```

Services:

- Portal dev server: `http://localhost:5173`
- GraphQL API: `http://localhost:8080/graphql`
- GraphiQL: `http://localhost:8080/graphiql`
- PostgreSQL: `localhost:5432`

Default database credentials are intentionally local-only:

```text
database: encoding_observability
user: encoding
password: encoding
```

## Example GraphQL Query

```graphql
query EncodingOverview {
  encodingOverview {
    activeJobs
    healthyStages
    globalSlo
    p95EncodeMinutes
    graphqlErrorRate
  }
  workflowRuns {
    id
    title
    stage
    status
    codec
    progress
  }
}
```

## Resume Bullet

Media Encoding Observability Portal | React, TypeScript, GraphQL, Java, PostgreSQL

- Architected a Netflix-inspired media encoding observability platform with a React/TypeScript developer portal, GraphQL API contract, workflow orchestration dashboards, A/B testing controls, Java backend systems, and PostgreSQL data model.
- Translated complex media encoding workflows into intuitive operational UIs for monitoring encode health, codec rollout guardrails, fleet throughput, and incident response.

## Notes

The frontend uses realistic mock operational data so it can be reviewed immediately. The Java API and PostgreSQL schema define the production-facing backend shape and can be extended by replacing the in-memory resolver records with JDBC repositories.
