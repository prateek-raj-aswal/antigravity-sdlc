# Constraints

<!-- 
  This file is injected into agent prompts via {{context.constraints}}.
  Constraints guide every agent's decisions — the planner scopes features around them,
  the architect designs within them, and the reviewer validates against them.
-->

## Timeline

| Milestone | Target Date | Hard/Soft Deadline | Notes |
|-----------|-------------|-------------------|-------|
| _[e.g., MVP]_ | _[YYYY-MM-DD]_ | _[Hard / Soft]_ | _[What's included?]_ |
| _[e.g., Beta]_ | _[YYYY-MM-DD]_ | _[Hard / Soft]_ | _[Who gets access?]_ |
| _[e.g., GA]_ | _[YYYY-MM-DD]_ | _[Hard / Soft]_ | _[Launch criteria?]_ |

## Budget

| Category | Budget | Notes |
|----------|--------|-------|
| Cloud Infrastructure | _[e.g., $500/month]_ | _[AWS/GCP/Azure free tier?]_ |
| Third-party Services | _[e.g., $0 — open source only]_ | _[Any paid APIs?]_ |
| Team Size | _[e.g., 2 backend + 1 frontend]_ | _[Part-time or full-time?]_ |
| AI/LLM Costs | _[e.g., $200/month]_ | _[Which models? Rate limits?]_ |

## Performance Requirements

| Metric | Requirement | Priority |
|--------|-------------|----------|
| API Response Time (p50) | _[e.g., < 100ms]_ | _[Must / Should / Could]_ |
| API Response Time (p95) | _[e.g., < 500ms]_ | _[Must / Should / Could]_ |
| API Response Time (p99) | _[e.g., < 2s]_ | _[Must / Should / Could]_ |
| Throughput | _[e.g., 1000 RPS]_ | _[Must / Should / Could]_ |
| Page Load Time | _[e.g., < 2s on 3G]_ | _[Must / Should / Could]_ |
| DB Query Time | _[e.g., < 50ms for reads]_ | _[Must / Should / Could]_ |
| Uptime SLA | _[e.g., 99.9%]_ | _[Must / Should / Could]_ |

## Scale Expectations

| Dimension | V1 (Launch) | V2 (6 months) | V3 (18 months) |
|-----------|------------|---------------|----------------|
| Users | _[e.g., 100]_ | _[e.g., 10K]_ | _[e.g., 100K]_ |
| Requests/day | _[e.g., 10K]_ | _[e.g., 1M]_ | _[e.g., 50M]_ |
| Data volume | _[e.g., 1GB]_ | _[e.g., 100GB]_ | _[e.g., 5TB]_ |
| Concurrent users | _[e.g., 10]_ | _[e.g., 500]_ | _[e.g., 5K]_ |

## Regulatory & Compliance

<!-- Check all that apply. Delete rows that don't apply. -->

| Regulation | Applies? | Impact |
|-----------|----------|--------|
| GDPR | _[Yes / No / TBD]_ | _[Data residency, right to delete, consent management]_ |
| HIPAA | _[Yes / No / TBD]_ | _[PHI handling, audit logs, encryption requirements]_ |
| SOC 2 | _[Yes / No / TBD]_ | _[Access controls, monitoring, incident response]_ |
| PCI DSS | _[Yes / No / TBD]_ | _[Payment data handling, tokenization]_ |
| CCPA | _[Yes / No / TBD]_ | _[California consumer privacy rights]_ |
| _[Other]_ | _[Yes / No / TBD]_ | _[Impact description]_ |

### Data Residency
- **Required regions**: _[e.g., EU only / US only / No restriction]_
- **Cross-border transfer**: _[Allowed / Not allowed / With conditions]_

### Data Retention
- **User data**: _[e.g., Retain for 2 years after account deletion]_
- **Logs**: _[e.g., 90 days hot, 1 year cold storage]_
- **Backups**: _[e.g., Daily for 30 days, weekly for 6 months]_

## Security Constraints

| Constraint | Requirement |
|-----------|-------------|
| Authentication | _[e.g., OAuth 2.0 / SAML / SSO required]_ |
| Authorization | _[e.g., RBAC with 3 roles: admin, editor, viewer]_ |
| Encryption at rest | _[e.g., AES-256 for all PII]_ |
| Encryption in transit | _[e.g., TLS 1.3 minimum]_ |
| Secret management | _[e.g., HashiCorp Vault / AWS Secrets Manager]_ |
| Dependency scanning | _[e.g., Snyk / Trivy on every build]_ |
| Penetration testing | _[e.g., Annual third-party pen test]_ |

## Technical Constraints

<!-- Hard limitations on what you can and cannot use. -->

### Must Use
- _[e.g., Must use company's internal authentication service]_
- _[e.g., Must deploy to existing Kubernetes cluster]_
- _[e.g., Must integrate with legacy Oracle DB for user data]_

### Must Not Use
- _[e.g., No vendor lock-in — must be cloud-agnostic]_
- _[e.g., No paid third-party UI component libraries]_
- _[e.g., No server-side rendering — SPA only]_

### Compatibility Requirements
- **Browsers**: _[e.g., Chrome 90+, Firefox 90+, Safari 15+, Edge 90+]_
- **Mobile**: _[e.g., Responsive web only / Native apps required]_
- **Accessibility**: _[e.g., WCAG 2.1 Level AA compliance]_
- **API Versioning**: _[e.g., URL-based (v1/v2) / Header-based]_

## Organizational Constraints

| Constraint | Details |
|-----------|---------|
| Team timezone | _[e.g., IST (UTC+5:30), async-first]_ |
| Code review policy | _[e.g., 1 approval required, no self-merge]_ |
| Branching strategy | _[e.g., GitFlow / Trunk-based development]_ |
| Release cadence | _[e.g., Bi-weekly sprints, deploy on Thursdays]_ |
| Documentation standard | _[e.g., ADRs for architecture, JSDoc for code]_ |
| Incident response | _[e.g., PagerDuty with 15-min ack SLA for P1]_ |

## Known Risks

<!-- Things that could derail the project. Be honest. -->

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| _[e.g., Scope creep from stakeholders]_ | _[High/Med/Low]_ | _[High/Med/Low]_ | _[e.g., Strict PRD sign-off process]_ |
| _[e.g., Key dependency becomes unmaintained]_ | _[High/Med/Low]_ | _[High/Med/Low]_ | _[e.g., Abstraction layer for easy swap]_ |
| _[e.g., Performance bottleneck at 10x scale]_ | _[High/Med/Low]_ | _[High/Med/Low]_ | _[e.g., Load test early, caching strategy]_ |
