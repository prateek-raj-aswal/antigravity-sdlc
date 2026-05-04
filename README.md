# 🚀 Antigravity SDLC Pipeline

A production-grade, AI-driven software delivery system with human-in-the-loop governance and autonomous execution.

> **2 human gates. 13 agents. Fully autonomous execution in between.**

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [How It Works](#-how-it-works)
- [Commands Reference](#-commands-reference)
- [Templates](#-templates)
- [Project Setup](#-project-setup)
- [Agent Reference](#-agent-reference)
- [Workflow Reference](#-workflow-reference)
- [Memory Stores](#-memory-stores)
- [FAQ](#-faq)

---

## ⚡ Quick Start

### 1. Setup your project context

Before running any pipeline, fill in the three context files:

```
context/product.md       → What you're building and for whom
context/tech-stack.md    → Technologies you're using
context/constraints.md   → Budget, timeline, compliance, performance SLAs
```

### 2. Run the full pipeline

```
@planner Run the full_pipeline with idea: "Build a task management app with 
real-time collaboration, role-based access, and Kanban boards"
```

### 3. Review at human gates

The pipeline will pause at two points for your input:
- **Gate 1**: Plan approval (after planning + grilling)
- **Gate 2**: Final code review (after all phases complete)

---

## 🧠 How It Works

```
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 1: PLANNING (Human-Supervised)                          │
│                                                                 │
│  💡 Idea → 📋 Planner → 🔥 Grill Me → 📋 Refine              │
│                                    ↓                            │
│                          👤 HUMAN APPROVAL                      │
│                          (approve/revise/reject)                │
│                                    ↓                            │
│                     📊 Kanban Init + Phase Orchestrator          │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 2: ARCHITECTURE                                         │
│                                                                 │
│  🏗️ Architect (all phases) → 📝 Artifact Parser                │
│  (produces structured API contracts, DB schemas, events)        │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 3: EXECUTION (Autonomous — no human gates)              │
│                                                                 │
│  For each phase group (parallel where possible):                │
│    ┌───────────────────────────────────────────────┐            │
│    │  🗄️ DB Migrations                             │            │
│    │  ↓                                            │            │
│    │  ⚙️ Backend ──┐                                │            │
│    │  🎨 Frontend ─┼─ PARALLEL                     │            │
│    │  🧪 QA Plan ──┘                                │            │
│    │  ↓                                            │            │
│    │  📝 Code Review → 🔁 QA Loop (until clean)    │            │
│    │  ↓                                            │            │
│    │  🔒 Security Scan → 📊 Kanban Update          │            │
│    └───────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 4: DEPLOYMENT                                           │
│                                                                 │
│  🚀 DevOps → 📝 Review → 🔒 Security Scan                     │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 5: FINAL REVIEW (Human-Supervised)                      │
│                                                                 │
│  📦 Human Review Agent (compiles everything)                    │
│                    ↓                                            │
│           👤 FINAL HUMAN REVIEW                                 │
│           (approve/approve with conditions/reject)              │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 6: DOCUMENTATION                                        │
│                                                                 │
│  📚 Doc Writer → README, API Docs, ADRs, Runbooks              │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Commands Reference

### Full Pipeline

Run the complete SDLC from idea to deployment:

```
@planner Run the full_pipeline with idea: "<your idea here>"
```

**With scale estimate:**
```
@planner Run the full_pipeline with idea: "<your idea>" 
  and scale_estimate: "50K users, 10M rows/year"
```

---

### Planning Only

Generate a plan without executing it:

```
@planner Run idea_to_plan with idea: "<your idea here>"
```

---

### Grill a Plan

Challenge an existing plan:

```
@grill_me Review this plan: <paste plan or reference>
```

---

### Execute a Single Phase

Run one phase autonomously:

```
@phase_orchestrator Execute phase PHASE-001 with design: <reference>
```

---

### Run QA Only

Test existing code:

```
@qa Run in INITIAL mode against: <code reference>
```

**Retest after fixes:**
```
@qa Run in RETEST mode. Previous bugs: <bug report>. Fixed code: <code reference>
```

---

### Security Scan

Scan code for vulnerabilities:

```
@security Scan backend code: <reference>
@security Scan frontend code: <reference>
@security Scan deployment config: <reference>
```

---

### Kanban Operations

```
@kanban STATUS                                    # View current board
@kanban PHASE_START phase_id: PHASE-001           # Start a phase
@kanban PHASE_COMPLETE phase_id: PHASE-001        # Complete a phase
@kanban MOVE story_id: US-001 from: todo to: in_progress
```

---

### Architecture Only

Design without implementing:

```
@architect Design architecture for this plan: <paste plan>
  Tech stack: <reference context/tech-stack.md>
  Constraints: <reference context/constraints.md>
```

---

### Generate Documentation

```
@doc_writer Generate documentation for:
  - Backend code: <reference>
  - API contracts: <reference>
  - Deployment config: <reference>
```

---

### Review Any Artifact

```
@reviewer Review this artifact:
  Type: Code | Design | PRD | Test | Deployment
  Artifact: <paste or reference>
```

---

## 📝 Templates

### Template 1: New Product from Scratch

```
@planner Run the full_pipeline with idea:

"Build [PRODUCT NAME]: [one-line description].

Core features:
1. [Feature 1]
2. [Feature 2]
3. [Feature 3]

Target users: [who will use this]
Key constraint: [most important limitation]"
```

**Example:**
```
@planner Run the full_pipeline with idea:

"Build TaskFlow: A real-time collaborative task management platform.

Core features:
1. Kanban boards with drag-and-drop
2. Real-time collaboration (WebSocket)
3. Role-based access control (Admin, Manager, Member)
4. Activity timeline and audit log
5. Email notifications for assignments

Target users: Small engineering teams (5-20 people)
Key constraint: Must handle 100 concurrent users with <200ms latency"
```

---

### Template 2: Add Feature to Existing System

```
@planner Run idea_to_plan with idea:

"Add [FEATURE] to the existing [SYSTEM].

Current state:
- [What exists today]
- [Relevant technical context]

New requirements:
1. [Requirement 1]
2. [Requirement 2]

Integration points:
- [How this connects to existing system]

Constraints:
- [Must not break existing functionality]
- [Timeline/budget limits]"
```

**Example:**
```
@planner Run idea_to_plan with idea:

"Add real-time notifications to the existing TaskFlow platform.

Current state:
- REST API with Spring Boot 3.2
- React 18 frontend with Zustand state management
- PostgreSQL 16 database
- No WebSocket infrastructure exists

New requirements:
1. In-app notification bell with unread count
2. Real-time updates when tasks are assigned/updated
3. Email digest for offline users (daily summary)
4. Notification preferences per user

Integration points:
- Must integrate with existing TaskService and UserService
- Must use existing auth (JWT tokens)

Constraints:
- Must not increase API response time by more than 10ms
- WebSocket connections must scale to 500 concurrent users"
```

---

### Template 3: Bug Fix / Improvement Sprint

```
@planner Run idea_to_plan with idea:

"Fix and improve [AREA] in [SYSTEM].

Current bugs:
1. [BUG-001]: [description]
2. [BUG-002]: [description]

Improvements needed:
1. [Performance/UX/Security improvement]
2. [Technical debt to address]

Acceptance criteria:
- All listed bugs must be resolved
- [Specific performance target]
- No regression in existing functionality"
```

---

### Template 4: API-Only Backend

```
@planner Run the full_pipeline with idea:

"Build a REST API for [PURPOSE].

Endpoints needed:
- POST /api/v1/[resource] — Create
- GET /api/v1/[resource] — List (with pagination)
- GET /api/v1/[resource]/{id} — Get by ID
- PUT /api/v1/[resource]/{id} — Update
- DELETE /api/v1/[resource]/{id} — Soft delete

Auth: [JWT / API Key / OAuth]
Database: [PostgreSQL / MongoDB]
Special requirements:
- [Rate limiting, caching, etc.]"
```

---

### Template 5: Microservice Addition

```
@planner Run idea_to_plan with idea:

"Add a new [SERVICE NAME] microservice to the platform.

Responsibility: [What this service owns]

APIs it exposes:
- [Endpoint 1]
- [Endpoint 2]

APIs it consumes:
- [Existing service] → [endpoint]

Events it produces:
- [Event name]: [when triggered]

Events it consumes:
- [Event name]: [what it does with it]

Data it owns:
- [Table/collection 1]
- [Table/collection 2]

Non-functional requirements:
- Latency: [target]
- Throughput: [target]
- Availability: [target]"
```

---

## ⚙️ Project Setup

### First-Time Setup

1. **Clone the repo** (if setting up a new machine):
   ```bash
   git clone <your-repo-url>
   cd antigravity-sdlc
   ```

2. **Fill in context files** — these are the ONLY files you customize per project:

   | File | What to fill in | Used by |
   |------|----------------|---------|
   | `context/product.md` | Product vision, personas, use cases, success metrics | planner, frontend |
   | `context/tech-stack.md` | Backend/frontend/DB/infra technologies with versions | architect, backend, frontend, devops |
   | `context/constraints.md` | Timeline, budget, performance SLAs, compliance, security | all agents |

3. **Import into Antigravity** (one-time per machine):
   ```
   import agents from ./agents/agents.yaml
   ```

### Multi-Project Setup

The agents, workflows, and memory schemas are **shared across all projects**. Only context files change per project.

**Option A: Separate repos per project**
```
project-alpha/     → clone antigravity-sdlc, fill in context/
project-beta/      → clone antigravity-sdlc, fill in context/
```

**Option B: Multi-project in one repo**
```
antigravity-sdlc/
├── agents/          → shared
├── workflows/       → shared
├── memory/          → shared schema
├── projects/
│   ├── alpha/context/    → product.md, tech-stack.md, constraints.md
│   └── beta/context/
```

---

## 🤖 Agent Reference

### Core Agents

| Agent | Input | Output | Memory Used |
|-------|-------|--------|-------------|
| `planner` | Idea + context | PRD, Phase Plan, User Stories, Execution Strategy | reads: `decisions_log`, `project_context` |
| `architect` | Validated plan + tech stack | Per-phase HLD/LLD, API contracts, DB schema | reads: `decisions_log` |
| `backend` | Parsed contracts | Spring Boot code, tests | reads: `patterns`, `bug_history` |
| `frontend` | Parsed contracts | React/TS components, tests | reads: `patterns` |
| `database` | Parsed DB schema | Migrations, indexing, query analysis | reads: `decisions_log` |

### Orchestration Agents

| Agent | Input | Output |
|-------|-------|--------|
| `phase_orchestrator` | Phase plan with dependencies | Execution order, parallel groups, critical path |
| `kanban` | Commands (INIT/MOVE/STATUS) | Board state JSON with summary stats |
| `artifact_parser` | Raw design output | Structured JSON: api_contracts, db_schema, events |

### Governance Agents

| Agent | Input | Output | Memory Used |
|-------|-------|--------|-------------|
| `grill_me` | Planning artifacts | Challenges, gaps, ambiguities, verdict | — |
| `reviewer` | Any artifact + type | Issues, verdict (PASS/FAIL) | reads: `decisions_log` |
| `human_review` | All phase outputs | Review package for human GO/NO-GO | — |
| `security` | Code/config | STRIDE, OWASP, remediations | reads/writes: `security_findings` |

### Domain Agents

| Agent | Input | Output | Memory Used |
|-------|-------|--------|-------------|
| `qa` | Code + contracts | Test plan, bugs, retest results | reads/writes: `bug_history` |
| `devops` | Code + design | Docker, K8s, CI/CD, monitoring | — |
| `doc_writer` | Any artifact | README, API docs, ADRs, runbooks | reads: `decisions_log` |

---

## 🔄 Workflow Reference

| Workflow | File | Human Gate? | Mode |
|----------|------|-------------|------|
| Plan Generation | `workflows/planning/idea_to_plan.yaml` | ✅ Plan Approval | supervised |
| Phase Execution | `workflows/execution/phase_execution.yaml` | ❌ | autonomous |
| Full Pipeline | `workflows/execution/full_pipeline.yaml` | ✅ Plan + Final Review | mixed |
| Final Review | `workflows/review/final_review.yaml` | ✅ GO/NO-GO | supervised |

### QA Iteration Loop (inside phase_execution)

```
repeat_until: no critical bugs
max_iterations: 3

  → QA runs tests (INITIAL or RETEST mode)
  → If critical bugs found:
      → Backend agent fixes backend bugs
      → Frontend agent fixes frontend bugs
      → QA retests ALL previous bugs
  → Loop continues until:
      → No critical bugs remain, OR
      → 3 iterations reached (escalate to human)
```

---

## 💾 Memory Stores

| Store | Purpose | Retention | Max |
|-------|---------|-----------|-----|
| `decisions_log` | Architecture & design decisions | persistent | 500 |
| `bug_history` | Bugs found during QA | persistent | 1000 |
| `patterns` | Reusable code patterns | persistent | 200 |
| `project_context` | Cross-run project state | persistent | 50 |
| `security_findings` | Vulnerability tracking | persistent | 500 |

Memory is **persistent across runs** — each run builds on knowledge from previous runs. The system gets smarter over time.

---

## ❓ FAQ

**Q: Do I need to set up agents/workflows for each project?**
No. Agents and workflows are universal. Only fill in `context/` files per project.

**Q: Can I skip the grill step?**
Not recommended, but if the grill verdict is `PROCEED`, the refine step is automatically skipped.

**Q: What if QA finds bugs after 3 iterations?**
The phase completes with remaining bugs logged. The `human_review` agent will flag them in the final review package, and you can reject or approve with conditions.

**Q: Can I run only part of the pipeline?**
Yes. Each workflow is independently runnable:
- Planning only: `idea_to_plan`
- Single phase: `phase_execution`
- Review only: `final_review`

**Q: How do I add a new agent?**
1. Create the agent definition in the appropriate `agents/<category>/agents.yaml`
2. Add it to the registry in `agents/agents.yaml`
3. Reference it in the relevant workflow steps

**Q: How do I customize agent behavior?**
Edit the `system_prompt` in the agent's YAML file. The prompt is injected at runtime. You can also pass additional context via workflow `input` fields.

---

## 📄 License

Internal use. Designed for teams using Antigravity AI assistant.
