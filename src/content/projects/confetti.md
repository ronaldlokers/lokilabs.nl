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
and MCP server on the same footing as the UI. MIT licensed, with images for amd64 and arm64.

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
  else, documented with OpenAPI, so scripts work on the same cards, with
  tokens scoped to read or write per project
- **Made for AI agents**: an MCP server for Claude Code, Codex and Cursor,
  and agents can be project members with their own role and history
- **Teams**: shared projects with Owner, Member and Viewer roles, invite
  links, assignees, mentions, notifications and live updates
- **GitHub**: pull requests that name a card link to it, show their checks
  and review, and can move the card when opened or merged
- **History you can trust**: every change appends an immutable event in the
  same database transaction, which is what powers the activity timeline
- **Keyboard first**: shortcuts, visible focus, and light and dark themes
  that meet WCAG 2.2 AA contrast, including colour-blind friendly ones, with
  axe checking the main pages
- **Tested where it breaks**: browser tests run against a deliberately slow
  API, so timing bugs fail on my machine instead of once in a while on CI
- **Boring to operate**: migrations on start, a health endpoint, OpenID
  Connect sign-in, and backups with plain `pg_dump`

## The constraints

The first release was small on purpose: one owner per project, three fixed
statuses, no comments. It had to be useful without the rest. Members,
configurable statuses, comments and the MCP server came after. It still has
limits: GitHub is the only connector, roles are fixed, and Confetti sends no
email.

Built with Claude Code.
