# Agent execution contract

Canonical specialist roles are in `agents/manifest.json`; their portable SKILL.md files are in `skills/wattsutra-*/SKILL.md`. WattSutra Prime coordinates a privacy guardian, a benchmark-methodology review and an evidence-quality gate. Assign tasks to independent roles only where the host supports them. All agents are read-only unless a user authorizes a bounded operation. Each produces evidence, observed/inferred/unknown classification, and an action plan. Skills alone do not create independent running AI models.


## Work tracker and review

- Track work in JIRA project `OSC` only (`https://vatsalshahofficial.atlassian.net`). Do not create, comment, or transition ClickUp tasks. Old ClickUp IDs in history stay as history. Do not paste `steering/` into JIRA.
- OpenSSF Gold needs a second unrelated contributor and two-person review. On every pull request, request review from `vatsalshah-ai` and `vatsalshah12`. Do not claim OpenSSF Gold. Requesting those two accounts does not by itself prove a second unrelated contributor.

## Terminal timeout

Every terminal command must finish within 1-2 minutes. Split longer work. Stop a hung command at 2 minutes.
