# Claude Code Lab Instructions

## Project purpose

This is a small Node.js API used to practise Claude Code customization.

## Architecture

The application follows this flow:

Route -> Service -> Data store

- Routes belong in `src/routes/`.
- Business logic belongs in `src/services/`.
- In-memory data belongs in `src/data/`.

## Coding rules

- Use CommonJS with `require` and `module.exports`.
- Use 2-space indentation.
- Keep route handlers small.
- Do not add new npm packages unless necessary.
- Do not introduce a database.
- Mention relevant file paths when explaining code.

## Change approval rule

Before modifying any source-code file:

1. Explain which files will change.
2. Present a small implementation plan.
3. Wait until I reply with exactly: `APPROVE CHANGES`

Do not modify source code before receiving that phrase.