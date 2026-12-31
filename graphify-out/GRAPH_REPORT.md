# Graph Report - WattSutra-AI  (2026-12-28)

## Corpus Check
- 157 files · ~76,014 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 8, .mdc 1, .cff 1)

## Summary
- 1027 nodes · 1243 edges · 113 communities (57 shown, 56 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.8)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb23efae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- engine.mjs
- build-docs.mjs
- with
- package.json
- analyze
- with
- fuzz.mjs
- ci.yml
- with
- scenarios.mjs
- deploy
- CLAUDE_MASTER_BUILD_PROMPT.md
- Detail
- Detail
- check-links.mjs
- Legal
- dependency-review.yml
- Commands
- Technical specification
- User guide
- WattSutra AI
- WattSutra-AI/README.md
- test-report.mjs
- Independent-style audit and evidence
- Real-world scenarios
- WattSutra Architecture
- Security and privacy
- Executive summary
- documents/WattSutra-AI/README.md
- Frequently asked questions
- updates
- Architecture
- gen-skills.mjs
- Changelog
- WattSutra Carbon Methodologist
- WattSutra Cost Lens
- WattSutra CPU Profiler
- WattSutra Evidence Ledger
- WattSutra Fairness Auditor
- WattSutra FinOps Auditor
- WattSutra GPU Scout
- WattSutra IDE Bridge
- WattSutra Latency Lens
- WattSutra Memory Sentinel
- WattSutra Optimization Planner
- WattSutra Power Meter
- WattSutra Chief Orchestrator
- WattSutra Privacy Guard
- WattSutra Probe Pilot
- WattSutra Quality Gate
- WattSutra Regression Watch
- WattSutra Report Composer
- WattSutra Variance Analyst
- WattSutra Workload Architect
- manifest.json
- WattSutra AI documentation
- Agent execution contract
- PULL_REQUEST_TEMPLATE.md
- Name and publishing
- wattsutra-carbon-methodologist.md
- wattsutra-cost-lens.md
- wattsutra-cpu-profiler.md
- wattsutra-evidence-ledger.md
- wattsutra-fairness-auditor.md
- wattsutra-finops-auditor.md
- wattsutra-gpu-scout.md
- wattsutra-ide-bridge.md
- wattsutra-latency-lens.md
- wattsutra-memory-sentinel.md
- wattsutra-optimization-planner.md
- wattsutra-power-meter.md
- wattsutra-prime.md
- wattsutra-privacy-guard.md
- wattsutra-probe-pilot.md
- wattsutra-quality-gate.md
- wattsutra-regression-watch.md
- wattsutra-report-composer.md
- wattsutra-variance-analyst.md
- wattsutra-workload-architect.md
- CLAUDE.md
- CODE_OF_CONDUCT.md
- DEVEX.md
- IDE_COMPATIBILITY.md
- MEASUREMENT_POLICY.md
- PLUGINS_TOOLS_CATALOG.md
- REPORT_MODEL.md
- STATUS.md
- WORKFLOWS.md
- html/evidence/samples/measurement.md
- WattSutra-AI/evidence/samples/measurement.md
- GEMINI.md
- GOVERNANCE.md
- ROADMAP.md
- install.sh script
- SUPPORT.md
- THIRD_PARTY_NOTICES.md
- 01-baseline.md
- 02-compare.md
- 03-carbon-model.md
- 04-cost-audit.md
- 05-release-gate.md
- 06-ide-bridge.md

## God Nodes (most connected - your core abstractions)
1. `runAudit()` - 20 edges
2. `esc()` - 16 edges
3. `scripts` - 16 edges
4. `hashObject()` - 14 edges
5. `verifyRun()` - 13 edges
6. `benchmark()` - 13 edges
7. `estimate()` - 11 edges
8. `validateExternal()` - 10 edges
9. `compare()` - 10 edges
10. `with` - 9 edges

## Surprising Connections (you probably didn't know these)
- `JSON Schemas` --references--> `validateRunShape()`  [INFERRED]
  WattSutra-AI/schemas/README.md → WattSutra-AI/packages/core/engine.mjs
- `Components` --references--> `runAudit()`  [INFERRED]
  WattSutra-AI/documents/WattSutra-AI/04-architecture.md → WattSutra-AI/packages/core/audit.mjs
- `Components` --references--> `primes()`  [INFERRED]
  WattSutra-AI/documents/WattSutra-AI/04-architecture.md → WattSutra-AI/packages/core/engine.mjs
- `Validation layers` --references--> `verifyRun()`  [INFERRED]
  WattSutra-AI/documents/WattSutra-AI/03-technical-spec.md → WattSutra-AI/packages/core/engine.mjs
- `Components` --references--> `verifyRun()`  [INFERRED]
  WattSutra-AI/documents/WattSutra-AI/04-architecture.md → WattSutra-AI/packages/core/engine.mjs

## Import Cycles
- None detected.

## Communities (113 total, 56 thin omitted)

### Community 0 - "engine.mjs"
Cohesion: 0.05
Nodes (76): Validation layers, Components, argv, get(), need(), root, auditHtml(), auditMarkdown() (+68 more)

### Community 1 - "build-docs.mjs"
Cohesion: 0.08
Nodes (48): bars(), decision(), defs(), dotPlot(), esc(), FAVICON, flow(), icon() (+40 more)

### Community 2 - "with"
Cohesion: 0.06
Nodes (50): name, runs-on, steps, timeout-minutes, GH_TOKEN, name, runs-on, steps (+42 more)

### Community 3 - "package.json"
Cohesion: 0.05
Nodes (40): author, bin, wattsutra, bugs, url, description, engines, node (+32 more)

### Community 4 - "analyze"
Cohesion: 0.06
Nodes (34): name, permissions, runs-on, steps, strategy, timeout-minutes, concurrency, cancel-in-progress (+26 more)

### Community 5 - "with"
Cohesion: 0.06
Nodes (33): jobs, publish, name, on, push, workflow_dispatch, permissions, attestations (+25 more)

### Community 6 - "fuzz.mjs"
Cohesion: 0.07
Nodes (29): runs-on, steps, timeout-minutes, jobs, explore, name, on, schedule (+21 more)

### Community 7 - "ci.yml"
Cohesion: 0.07
Nodes (29): concurrency, cancel-in-progress, group, node, os, jobs, test, include (+21 more)

### Community 8 - "with"
Cohesion: 0.07
Nodes (29): permissions, runs-on, steps, timeout-minutes, jobs, analysis, name, on (+21 more)

### Community 9 - "scenarios.mjs"
Cohesion: 0.09
Nodes (28): c1, c2, c3, cli(), cmd(), compare(), edited, empty (+20 more)

### Community 10 - "deploy"
Cohesion: 0.07
Nodes (27): concurrency, cancel-in-progress, group, environment, permissions, runs-on, steps, timeout-minutes (+19 more)

### Community 11 - "CLAUDE_MASTER_BUILD_PROMPT.md"
Cohesion: 0.08
Nodes (24): 01. Product positioning, mission, and differentiators, 02. Architecture — all engineering levels, 03. Agent architecture: 20 specialist roles, 04. Skills, rules, workflows, and portable adapters, 05. Measurement taxonomy and provenance invariants, 06. Benchmark science and fairness gate, 07. CPU, memory, GPU and hardware-meter adapters, 08. Carbon and energy estimation policy (+16 more)

### Community 12 - "Detail"
Cohesion: 0.08
Nodes (23): A01 Benchmark runs verify and keep quality parity, A02 Edited reports are rejected (integrity hash), A03 Internally inconsistent reports are rejected even with a recomputed hash, A04 Measured runs contain no energy, carbon or cost values, A05 Incomparable workloads are refused, A06 Quality mismatch yields a FAIL gate, A07 Environment mismatch downgrades the gate to REVIEW_REQUIRED, A08 Too few samples never earns PASS (+15 more)

### Community 13 - "Detail"
Cohesion: 0.09
Nodes (23): A01 Benchmark runs verify and keep quality parity, A02 Edited reports are rejected (integrity hash), A03 Internally inconsistent reports are rejected even with a recomputed hash, A04 Measured runs contain no energy, carbon or cost values, A05 Incomparable workloads are refused, A06 Quality mismatch yields a FAIL gate, A07 Environment mismatch downgrades the gate to REVIEW_REQUIRED, A08 Too few samples never earns PASS (+15 more)

### Community 14 - "check-links.mjs"
Cohesion: 0.11
Nodes (16): concurrency, cancel-in-progress, group, name, on, pull_request, push, workflow_dispatch (+8 more)

### Community 15 - "Legal"
Cohesion: 0.12
Nodes (17): Assets, Automated checks, Claims the project does not make, Dependencies and data, Environmental and marketing claims, Export and privacy law, Known gaps (honest), Legal (+9 more)

### Community 16 - "dependency-review.yml"
Cohesion: 0.12
Nodes (15): jobs, review, name, on, pull_request, permissions, contents, branches (+7 more)

### Community 17 - "Commands"
Cohesion: 0.13
Nodes (15): Acceptance criteria and where they are tested, `audit`, `bench`, Commands, `compare`, `doctor`, `agents`, `--version`, `server`, `estimate`, Evidence kinds (+7 more)

### Community 18 - "Technical specification"
Cohesion: 0.14
Nodes (14): Canonical hashing, CI, Data model, Estimator formulas, Extension points (planned), Gate logic (order matters), Measurement details, Run (`wattsutra.run.v1`) (+6 more)

### Community 19 - "User guide"
Cohesion: 0.14
Nodes (14): 10-minute offline walkthrough, 1. Run the self-audit, 2. Benchmark two algorithms, 3. Verify, then compare, 4. Add your own assumptions (optional), 5. If you have a real meter, 6. Make a report, CI example (+6 more)

### Community 20 - "WattSutra AI"
Cohesion: 0.15
Nodes (13): 60-second demo, Commands, Comparison gates, Contributing, Documentation, Evidence kinds, Honest limits, Proof, not promises (+5 more)

### Community 21 - "WattSutra-AI/README.md"
Cohesion: 0.24
Nodes (4): Contributing, Agent catalog, Cases, Test results (observed)

### Community 22 - "test-report.mjs"
Cohesion: 0.18
Nodes (9): cases, files, git, md, outDir, r, result, root (+1 more)

### Community 23 - "Independent-style audit and evidence"
Cohesion: 0.20
Nodes (10): Findings log, How to reproduce, Independent-style audit and evidence, Live sample numbers (from that run), Method, Modeled estimate in the same run, Results (sample run, Node 24, Windows x64), Reviewer checklist (+2 more)

### Community 24 - "Real-world scenarios"
Cohesion: 0.20
Nodes (9): 1. "My pull request is 4x faster, so it is greener", 2. The faster version returns a wrong answer, 3. The baseline came from another machine, 4. Someone "tidies" a number in the report, 5. Sustainability asks for the carbon number, 6. The lab has a real power meter, 7. An AI assistant should follow the same rules, Real-world scenarios (+1 more)

### Community 25 - "WattSutra Architecture"
Cohesion: 0.22
Nodes (8): Component level, Data level, Enterprise level, Evidence taxonomy, Operational and security levels, Risks, System level, WattSutra Architecture

### Community 26 - "Security and privacy"
Cohesion: 0.22
Nodes (7): Threat model and mitigations, Automated checks, Reporting a vulnerability, Security and privacy, Supported versions, Threat model, What the software does and does not do

### Community 27 - "Executive summary"
Cohesion: 0.22
Nodes (9): Cost and risk, Decisions needed from a sponsor, Executive summary, Status at a glance, The problem, What it is not, What WattSutra AI is, Who benefits (+1 more)

### Community 29 - "Frequently asked questions"
Cohesion: 0.22
Nodes (9): Can I benchmark my own application?, Can I use it commercially?, Does it need an API key?, Does WattSutra measure my power use?, Frequently asked questions, Is anything sent over the network?, Is the self-audit a certificate?, What does REVIEW_REQUIRED mean? (+1 more)

### Community 30 - "updates"
Cohesion: 0.22
Nodes (8): default-days, interval, updates, cooldown, directory, package-ecosystem, schedule, version

### Community 31 - "Architecture"
Cohesion: 0.25
Nodes (8): Agent model, Architecture, Data flow for a fair comparison, Design pillars, Future architecture (not built), Key decisions (ADR summary), System context, Trust boundaries

### Community 32 - "gen-skills.mjs"
Cohesion: 0.25
Nodes (5): check, manifest, root, stale, T

### Community 33 - "Changelog"
Cohesion: 0.29
Nodes (6): 0.1.0 — 2026-11-11, 0.2.0 — 2026-11-11, 0.2.1 — 2026-11-16, 0.2.2 — 2026-12-05, Changelog, Unreleased

### Community 34 - "WattSutra Carbon Methodologist"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Carbon Methodologist, When to use

### Community 35 - "WattSutra Cost Lens"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Cost Lens, When to use

### Community 36 - "WattSutra CPU Profiler"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra CPU Profiler, When to use

### Community 37 - "WattSutra Evidence Ledger"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Evidence Ledger, When to use

### Community 38 - "WattSutra Fairness Auditor"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Fairness Auditor, When to use

### Community 39 - "WattSutra FinOps Auditor"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra FinOps Auditor, When to use

### Community 40 - "WattSutra GPU Scout"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra GPU Scout, When to use

### Community 41 - "WattSutra IDE Bridge"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra IDE Bridge, When to use

### Community 42 - "WattSutra Latency Lens"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Latency Lens, When to use

### Community 43 - "WattSutra Memory Sentinel"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Memory Sentinel, When to use

### Community 44 - "WattSutra Optimization Planner"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Optimization Planner, When to use

### Community 45 - "WattSutra Power Meter"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Power Meter, When to use

### Community 46 - "WattSutra Chief Orchestrator"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Chief Orchestrator, When to use

### Community 47 - "WattSutra Privacy Guard"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Privacy Guard, When to use

### Community 48 - "WattSutra Probe Pilot"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Probe Pilot, When to use

### Community 49 - "WattSutra Quality Gate"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Quality Gate, When to use

### Community 50 - "WattSutra Regression Watch"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Regression Watch, When to use

### Community 51 - "WattSutra Report Composer"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Report Composer, When to use

### Community 52 - "WattSutra Variance Analyst"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Variance Analyst, When to use

### Community 53 - "WattSutra Workload Architect"
Cohesion: 0.29
Nodes (6): Constraints, Evidence taxonomy, Output, Protocol, WattSutra Workload Architect, When to use

### Community 54 - "manifest.json"
Cohesion: 0.40
Nodes (4): agents, createdBy, product, schema

### Community 55 - "WattSutra AI documentation"
Cohesion: 0.40
Nodes (5): Evidence files, How to keep these docs true, One-paragraph summary, Reading order, WattSutra AI documentation

### Community 56 - "Agent execution contract"
Cohesion: 0.50
Nodes (3): Agent execution contract, Terminal timeout, Work tracker and review

### Community 59 - "PULL_REQUEST_TEMPLATE.md"
Cohesion: 0.50
Nodes (3): Evidence, Required reviewers, What changed

## Knowledge Gaps
- **56 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architecture` connect `Architecture` to `engine.mjs`, `documents/WattSutra-AI/README.md`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `engine.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.050970873786407765 - nodes in this community are weakly interconnected._
- **Why does `Components` connect `engine.mjs` to `Architecture`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `build-docs.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08489795918367347 - nodes in this community are weakly interconnected._
- **Why does `jobs` connect `with` to `check-links.mjs`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.0563265306122449 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._