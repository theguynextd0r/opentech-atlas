# OpenTech Atlas: Progress Log

Release target: **v1.0 on 16 January 2027**
Started: 17 December 2026

## Scope (v1.0)
- 12 tasks (6 IT Support, 6 Cybersecurity); stretch goal 16
- Task engine, portfolio with print-to-PDF, Career Hub, Knowledge Base (6-8 topics)
- No backend or accounts in v1. Progress saved in the browser, with JSON backup.
- Fallback rule: if the task engine is not working by 3 January, cut to 8 tasks.

## Completed
- [x] Day 1: Node, Git and VS Code confirmed; Git identity configured
- [x] Day 1: GitHub repository created and cloned
- [x] Day 1: React + Vite project running locally
- [x] Day 1: Tailwind CSS installed and working
- [x] Day 1: App shell (sidebar, layout, routing, Dashboard) working on desktop and mobile

## In progress
- [ ] Day 2: IT Support Path page
- [ ] Day 2: Task data format (JSON)

## Up next
- [ ] Task workspace (scenario, evidence, hints, submission)
- [ ] First two tasks end to end (ITS-001, SEC-001)
- [ ] Portfolio, print-to-PDF, backup and restore
- [ ] Remaining tasks, Knowledge Base, Career Hub
- [ ] README, safety page, v1.0 release

## Lessons learned
- Commit often. A commit is a safe point to return to.
- File paths matter: `src/pages/Dashboard.jsx` is not the same as `src/src/pages/Dashboard.jsx`.