# 🚀 Antigravity SDLC Pipeline (Disciplined Execution)

A production-grade, AI-driven software delivery system built on bounded contexts, Deep Modules, and Test-Driven Development (TDD).

> **2 human gates. 13 agents. Story-bounded autonomous execution.**

---

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [How It Works (TDD Loop)](#-how-it-works)
- [Commands Reference](#-commands-reference)
- [Templates](#-templates)
- [Project Setup](#-project-setup)
- [Agent Reference](#-agent-reference)
- [Workflow Reference](#-workflow-reference)
- [Memory Stores](#-memory-stores)
- [Architecture Principles](#-architecture-principles-enforced)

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

The pipeline stops for your input at critical junctures:
- **Gate 1**: Alignment Phase (Answer `grill_me` questions before PRD is written)
- **Gate 2**: Final code review (GO/NO-GO decision)
- **Bonus Gate**: Architecture Improvement (Choose refactor options)

---

## 🧠 How It Works

```
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 1: ALIGNMENT & PLANNING (Human-Supervised)              │
│                                                                 │
│  💡 Idea → 🔍 Grill Me (Finds assumptions/gaps)                 │
│                 ↓                                               │
│            👤 HUMAN ALIGNMENT (Answers questions)               │
│                 ↓                                               │
│            📋 Planner (PRD + Vertical Slices + Stories)         │
│                 ↓                                               │
│            📊 Kanban (Execution Driver)                         │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 2: DEEP MODULE ARCHITECTURE                             │
│                                                                 │
│  🏗️ Architect → 📝 Artifact Parser (Story-Scoped Extraction)   │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 3: STORY EXECUTION (Dependency-Aware TDD Loop)          │
│                                                                 │
│  For each READY story (Max 3 Parallel, Kanban status=="done"):  │
│    ┌───────────────────────────────────────────────┐            │
│    │  🧪 QA generates strict test plan FIRST       │            │
│    │  ↓                                            │            │
│    │  ⚙️ Backend + Frontend Implement to Interface │            │
│    │  ↓                                            │            │
│    │  🔁 TDD Loop (Tests, Acceptance Gate, &       │            │
│    │     Contract Verification)                    │            │
│    │     - Max 5 iterations → Human Escalation     │            │
│    │  ↓                                            │            │
│    │  📝 Deep Module Review → 🔒 Security Scan     │            │
│    └───────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 4: CONTINUOUS ARCHITECTURE IMPROVEMENT                  │
│                                                                 │
│  🏗️ Architect analyzes codebase for shallow modules & coupling │
└─────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────┐
│  PHASE 5: DEPLOYMENT & FINAL REVIEW (Human-Supervised)         │
│                                                                 │
│  🚀 DevOps → 📦 Human Review Agent → 👤 FINAL REVIEW            │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 Commands Reference

### Full Pipeline
```
@planner Run the full_pipeline with idea: "<your idea here>"
```

### Alignment Only
```
@grill_me Align on this idea: <paste idea>
```

### Execute a Single Story
```
@phase_orchestrator Run execute_story for story: US-001 with design: <reference>
```

### Continuous Architecture Improvement
```
@architect Run improve_architecture against codebase: "./src"
```

### Kanban Operations
```
@kanban STATUS                                    # View current board
@kanban MOVE story_id: US-001 from: todo to: in_progress
```

### Generate Documentation
```
@doc_writer Generate documentation for:
  - Backend code: <reference>
  - API contracts: <reference>
  - Deployment config: <reference>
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

### Template 2: Continuous Architecture Improvement

```
@architect Run improve_architecture against the codebase at [PATH].
Focus specifically on finding tight coupling in the [COMPONENT] module 
and proposing deep module refactor options.
```

---

## ⚙️ Project Setup

### First-Time Setup

1. **Clone the repo**:
   ```bash
   git clone <your-repo-url>
   cd antigravity-sdlc
   ```

2. **Fill in context files**:

   | File | What to fill in | Used by |
   |------|----------------|---------|
   | `context/product.md` | Product vision, personas, use cases, success metrics | planner, frontend |
   | `context/tech-stack.md` | Backend/frontend/DB/infra technologies with versions | architect, backend, frontend, devops |
   | `context/constraints.md` | Timeline, budget, performance SLAs, compliance, security | all agents |

3. **Import into Antigravity**:
   ```
   import agents from ./agents/agents.yaml
   ```

---

## 🤖 Agent Reference

### Core Agents
| Agent | Role | Focus |
|-------|------|-------|
| `planner` | Produces PRD, Vertical Slices, Stories | Bounded by human alignment |
| `architect` | Produces API contracts and DB schemas | Enforces Deep Modules |
| `backend` | Implements backend code | Constrained by exact interfaces (Smart Zone) |
| `frontend` | Implements UI | Constrained by exact contracts |
| `database` | Schema validation & migrations | Bounded context schema updates |

### Orchestration Agents
| Agent | Role | Focus |
|-------|------|-------|
| `phase_orchestrator` | Parallel story scheduling | Story-level dependency mapping |
| `kanban` | Execution source of truth | Tracks state (todo → in_progress → done) |
| `artifact_parser` | Contract extraction | Feeds downstream agents exact interface JSON |

### Governance Agents
| Agent | Role | Focus |
|-------|------|-------|
| `grill_me` | Alignment phase driver | Surfaces assumptions and forces clarity |
| `reviewer` | Quality gatekeeper | Enforces Deep Module boundaries |
| `human_review` | Aggregator | Prepares final GO/NO-GO package |
| `security` | Security analyst | STRIDE, OWASP, code scanning |

### Domain Agents
| Agent | Role | Focus |
|-------|------|-------|
| `qa` | TDD loop driver | Generates strict tests *before* code is written |
| `devops` | Infrastructure & CI/CD | K8s, Docker, deployments |
| `doc_writer` | Documentation | READMEs, APIs, ADRs |

---

## 🔄 Workflow Reference

| Workflow | File | Focus | Human Gate? |
|----------|------|-------|-------------|
| Idea to Plan | `planning/idea_to_plan.yaml` | Alignment & PRD generation | ✅ Yes (Alignment) |
| Execute Story | `execution/execute_story.yaml` | Single story TDD loop (Ralph Loop) | ❌ No |
| Full Pipeline | `execution/full_pipeline.yaml` | End-to-end orchestration | ✅ Yes (2 gates) |
| Improve Arch | `architecture/improve_architecture.yaml` | Refactor options generation | ✅ Yes (Selection) |
| Final Review | `review/final_review.yaml` | Human GO/NO-GO approval | ✅ Yes |

---

## 💾 Memory Stores

| Store | Purpose | Retention |
|-------|---------|-----------|
| `decisions_log` | Architecture & design decisions | persistent |
| `bug_history` | Bugs found during TDD loop | persistent |
| `patterns` | Reusable code patterns (extracted after green tests) | persistent |
| `project_context` | Cross-run project state | persistent |
| `security_findings` | Vulnerability tracking | persistent |

---

## ⚙️ Architecture Principles Enforced

1. **Alignment First**: The system refuses to generate a PRD until a human answers the `grill_me` agent's open questions.
2. **Deep Modules**: The `architect` defines strict interfaces. The `backend` implements them blindly without making new design decisions.
3. **Bounded Context (Smart Zone)**: During execution, the agent is only fed the current story and its specific parsed contracts. Full design inference is strictly blocked.
4. **TDD / Ralph Loop**: The `qa` agent writes tests based on acceptance criteria *before* implementation.
5. **Acceptance Criteria Hard Gate**: The TDD loop does not terminate silently. Code is explicitly refactored for missing acceptance criteria until 100% satisfied. Oscillation is prevented by actively verifying no regressions occur during fixes.
6. **Strict Contract Compliance**: Implementations are independently verified against parsed API, DB, and Event contracts. Non-compliant code is rejected back into the fix loop, preventing silent architecture drift.
7. **Failure Escalation**: Execution loops will not infinite-loop. Reaching max iterations triggers an automatic escalation report which halts the pipeline and requires a human review to unblock.
8. **Dependency-Aware Parallelism**: Stories execute truly in parallel (throttled to a maximum of 3 concurrent stories) but ONLY when the Kanban board explicitly marks all prerequisite stories with `status == "done"`. Assumed completion is never relied upon.
9. **No Horizontal Slices**: Planners are blocked from creating "DB phases." Every slice must be a full vertical feature.
