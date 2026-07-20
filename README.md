# Claude Code Customization Lab

A simple Node.js API project created to practise Claude Code customization using:

* `CLAUDE.md`
* Skills
* Subagents

## Project Structure

```text
claude-code-customization-lab/
├── src/
│   ├── data/
│   │   └── bookStore.js
│   ├── services/
│   │   └── bookService.js
│   ├── routes/
│   │   └── bookRoutes.js
│   └── server.js
├── .claude/
│   ├── skills/
│   │   └── explain-request-flow/
│   │       └── SKILL.md
│   └── agents/
│       └── codebase-researcher.md
├── CLAUDE.md
├── package.json
└── README.md
```

## Claude Customization

### CLAUDE.md

`CLAUDE.md` contains project-level instructions for Claude.

It can define:

* Project architecture
* Coding conventions
* Safety rules
* File structure
* Rules Claude should follow before changing code

### Skill

A skill is a reusable procedure for completing a specific task.

This project includes:

```text
/explain-request-flow
```

It helps Claude trace an API request through:

```text
Route → Service → Data Store → Response
```

Example:

```text
/explain-request-flow GET /api/books/1
```

### Subagent

A subagent is a specialist Claude worker with its own instructions and tools.

This project includes:

```text
codebase-researcher
```

It can investigate the codebase, trace execution flows, and report findings without modifying files.

Example:

```text
Use the codebase-researcher subagent to analyse GET /api/books/1.
```

## Run the Project

Install dependencies:

```bash
npm install
```

Start the API:

```bash
npm start
```

The API runs at:

```text
http://localhost:3000
```

Available endpoints:

```text
GET /health
GET /api/books
GET /api/books/:id
```

## Purpose

This repository is a small practical lab for learning how Claude Code can be customized before applying the same concepts to large or legacy software projects.
