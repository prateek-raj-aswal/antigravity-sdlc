# Product Context

<!-- 
  This file is injected into agent prompts via {{context.product}}.
  Fill in each section before running the pipeline.
  Delete the example text and replace with your project details.
-->

## Product Name

<!-- e.g., "Skoll — Intelligent Incident Management Platform" -->
_[Your product name and tagline]_

## Vision

<!-- One sentence describing the long-term aspiration. -->
_[What does the world look like if this product succeeds?]_

## Problem Statement

<!-- 
  What pain exists today? Who feels it? How severe is it?
  Be specific — "users struggle with X" is better than "things are hard."
-->
_[Describe the core problem this product solves]_

## Target Users

<!-- Define 2-4 user personas. For each: -->

### Persona 1: _[Role Name]_
- **Who**: _[Job title, team, org size]_
- **Tech Literacy**: _[Low / Medium / High]_
- **Pain Points**: _[What frustrates them today?]_
- **Usage Frequency**: _[Daily / Weekly / Monthly]_
- **Success Metric**: _[How do they measure if this product helps?]_

### Persona 2: _[Role Name]_
- **Who**: _[Job title, team, org size]_
- **Tech Literacy**: _[Low / Medium / High]_
- **Pain Points**: _[What frustrates them today?]_
- **Usage Frequency**: _[Daily / Weekly / Monthly]_
- **Success Metric**: _[How do they measure if this product helps?]_

<!-- Add more personas as needed -->

## Core Use Cases

<!-- List the 3-5 most important things users will do with this product. -->

1. **_[Use Case Name]_**: _[As a (persona), I want to (action) so that (outcome)]_
2. **_[Use Case Name]_**: _[As a (persona), I want to (action) so that (outcome)]_
3. **_[Use Case Name]_**: _[As a (persona), I want to (action) so that (outcome)]_

## Success Metrics

<!-- How will you know this product is working? Be measurable. -->

| Metric | Target | Measurement Method |
|--------|--------|--------------------|
| _[e.g., API response time]_ | _[< 200ms p95]_ | _[Prometheus metrics]_ |
| _[e.g., User adoption rate]_ | _[> 80% of target users within 3 months]_ | _[Analytics dashboard]_ |
| _[e.g., Error rate]_ | _[< 0.1% of requests]_ | _[Error tracking (Sentry)]_ |

## Competitive Landscape

<!-- What alternatives exist? Why is this product better? -->

| Competitor | Strengths | Weaknesses | Our Differentiator |
|------------|-----------|------------|-------------------|
| _[Name]_ | _[What they do well]_ | _[Where they fall short]_ | _[Why we're better]_ |

## Non-Goals

<!-- Explicitly state what this product is NOT. Prevents scope creep. -->

- _[e.g., This is not a replacement for Jira]_
- _[e.g., We will not support mobile apps in v1]_
- _[e.g., This does not handle billing or payments]_

## Domain Glossary

<!-- Define domain-specific terms that agents need to understand. -->

| Term | Definition |
|------|-----------|
| _[Term]_ | _[What it means in this project's context]_ |
