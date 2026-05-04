# Tech Stack

<!-- 
  This file is injected into agent prompts via {{context.tech_stack}}.
  Fill in each section with your chosen technologies.
  The architect agent uses this to align designs; backend/frontend agents use it for implementation.
-->

## Backend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| Framework | _[e.g., Spring Boot]_ | _[e.g., 3.3.x]_ | _[Why this over alternatives?]_ |
| Language | _[e.g., Java]_ | _[e.g., 21 LTS]_ | _[Why this version?]_ |
| Build Tool | _[e.g., Gradle]_ | _[e.g., 8.x]_ | _[Kotlin DSL vs Groovy?]_ |
| API Style | _[e.g., REST / GraphQL / gRPC]_ | — | _[Why this style?]_ |
| Auth | _[e.g., Spring Security + JWT]_ | — | _[Stateless vs session-based?]_ |

## Frontend

| Layer | Technology | Version | Justification |
|-------|-----------|---------|---------------|
| Framework | _[e.g., React]_ | _[e.g., 18.x]_ | _[Why this over alternatives?]_ |
| Language | _[e.g., TypeScript]_ | _[e.g., 5.x]_ | _[Strict mode enabled?]_ |
| State Mgmt | _[e.g., Zustand]_ | _[e.g., 4.x]_ | _[Why not Redux/MobX?]_ |
| Styling | _[e.g., CSS Modules / Tailwind]_ | — | _[Design system approach?]_ |
| Build Tool | _[e.g., Vite]_ | _[e.g., 5.x]_ | _[Why not Webpack?]_ |

## Database

| Type | Technology | Version | Justification |
|------|-----------|---------|---------------|
| Primary DB | _[e.g., PostgreSQL]_ | _[e.g., 16.x]_ | _[Why relational?]_ |
| Cache | _[e.g., Redis]_ | _[e.g., 7.x]_ | _[Caching strategy?]_ |
| Search | _[e.g., Elasticsearch]_ | _[e.g., 8.x]_ | _[Full-text search needed?]_ |
| Migrations | _[e.g., Flyway]_ | _[e.g., 10.x]_ | _[Why not Liquibase?]_ |

## Messaging & Events

| Component | Technology | Version | Justification |
|-----------|-----------|---------|---------------|
| Message Broker | _[e.g., Apache Kafka / RabbitMQ]_ | _[version]_ | _[Event-driven needs?]_ |
| Event Format | _[e.g., CloudEvents / Avro]_ | — | _[Schema registry?]_ |

## Infrastructure & DevOps

| Component | Technology | Version | Justification |
|-----------|-----------|---------|---------------|
| Containerization | _[e.g., Docker]_ | _[e.g., 24.x]_ | — |
| Orchestration | _[e.g., Kubernetes]_ | _[e.g., 1.30]_ | _[Managed vs self-hosted?]_ |
| CI/CD | _[e.g., GitHub Actions]_ | — | _[Why not GitLab CI?]_ |
| Cloud Provider | _[e.g., AWS / GCP / Azure]_ | — | _[Region requirements?]_ |
| IaC | _[e.g., Terraform / Pulumi]_ | _[version]_ | _[Why this tool?]_ |

## Observability

| Component | Technology | Version | Justification |
|-----------|-----------|---------|---------------|
| Logging | _[e.g., SLF4J + Logback → ELK]_ | — | _[Structured JSON?]_ |
| Metrics | _[e.g., Micrometer → Prometheus]_ | — | _[Custom metrics needed?]_ |
| Tracing | _[e.g., OpenTelemetry → Jaeger]_ | — | _[Distributed tracing?]_ |
| Alerting | _[e.g., PagerDuty / Grafana Alerts]_ | — | _[On-call rotation?]_ |

## Testing

| Type | Technology | Version | Notes |
|------|-----------|---------|-------|
| Unit (Backend) | _[e.g., JUnit 5 + Mockito]_ | — | _[Coverage target?]_ |
| Unit (Frontend) | _[e.g., Vitest / Jest]_ | — | _[Component testing?]_ |
| Integration | _[e.g., Testcontainers]_ | — | _[DB/Kafka in tests?]_ |
| E2E | _[e.g., Playwright / Cypress]_ | — | _[Critical user flows?]_ |
| Load | _[e.g., k6 / Gatling]_ | — | _[Target RPS?]_ |

## Version Pinning Policy

<!-- How strictly do you pin versions? -->

- **Production dependencies**: _[e.g., Pin to exact patch version (1.2.3)]_
- **Dev dependencies**: _[e.g., Pin to minor version (^1.2.0)]_
- **Docker base images**: _[e.g., Pin to specific digest, never use :latest]_
- **Update cadence**: _[e.g., Monthly dependency review via Dependabot]_

## Decisions & Trade-offs

<!-- Document any non-obvious tech stack decisions here. -->

### Decision 1: _[Title]_
- **Context**: _[Why was this decision needed?]_
- **Decision**: _[What was chosen?]_
- **Alternatives Considered**: _[What else was evaluated?]_
- **Consequences**: _[What are the trade-offs?]_
