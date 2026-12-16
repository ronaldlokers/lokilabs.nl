---
title: "Confetti"
description: "Self-hosted project management for small teams and solo developers. Bring order to the party."
tech: ["typescript", "vue", "nuxt", "postgresql", "drizzle", "tailwind", "docker"]
repo: "https://github.com/ronaldlokers/confetti"
badge: "daily use"
order: 0
screenshot: /assets/projects/confetti.png
---

## The result

An open source project-management app that runs on your own server: one
container plus PostgreSQL. An ordered backlog, a clear board, and a REST API
on the same footing as the UI. MIT licensed, with images for amd64 and arm64.

I use it daily, running on [my Kubernetes homelab](/projects/homelab/).

## The problem

Project management has a habit of becoming a job of its own. Confetti is for
small teams and solo developers who want to know what's next and what's in
play, without the process that usually comes attached.

## The approach

- **An ordered backlog**: cards get stable keys like `CF-42` that never
  change or get reused, in sections you name and reorder yourself
- **Kanban or sprints**: let one section feed the board, or plan sprints and
  decide where unfinished work goes when one completes
- **API first-class**: the web UI uses the same `/api/v1` routes as everyone
  else, so scripts and AI agents work on the same cards, with tokens scoped
  to read or write per project
- **History you can trust**: every change appends an immutable event in the
  same database transaction, which is what powers the activity timeline
- **Keyboard first**: shortcuts, visible focus, and light and dark themes
  that meet WCAG 2.2 AA contrast, with axe checking the main pages
- **Tested where it breaks**: browser tests run against a deliberately slow
  API, so timing bugs fail on my machine instead of once in a while on CI
- **Boring to operate**: migrations on start, a health endpoint, OpenID
  Connect sign-in, and backups with plain `pg_dump`

## The constraints

V1 is small on purpose. Projects belong to one person, the board has three
fixed statuses, and there are no comments yet. The roadmap has members,
configurable statuses and an MCP server on it; the first release had to be
useful without them.

Built with Claude Code.
