# AI Agentic Project Template

A starter template for building AI agentic projects using a 3-layer architecture that separates intent, orchestration, and execution for reliability and maintainability.

## The 3-Layer Architecture

| Layer | Purpose | Location |
|-------|---------|----------|
| **Directive** | What to do — SOPs in natural language | `directives/` |
| **Orchestration** | Decision making — the AI reads directives, calls tools, handles errors | You (the AI) |
| **Execution** | Doing the work — deterministic Python scripts | `execution/` |

**Why this works:** LLMs are probabilistic; business logic should be deterministic. By pushing complexity into Python scripts, you avoid error compounding. The AI focuses on routing and decision-making, not low-level execution.

## Project Structure

```
├── directives/     # Markdown SOPs — goals, inputs, tools, outputs, edge cases
├── execution/      # Python scripts — API calls, data processing, file operations
├── .tmp/           # Intermediate files (gitignored, regenerated as needed)
├── .env            # Your API keys and secrets (gitignored; create from .env.example)
├── .env.example    # Template for environment variables
├── AGENTS.md       # Agent instructions (mirrored across AI environments)
├── CLAUDE.md       # Same as AGENTS.md
├── CURSOR.md       # Same as AGENTS.md
├── GEMINI.md       # Same as AGENTS.md
└── requirements.txt
```

## Getting Started

1. **Copy this template** to start a new project.

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env and add your API keys
   ```

3. **Create directives** in `directives/` — write markdown SOPs that define what you want done (goals, inputs, which scripts to use, outputs).

4. **Create execution scripts** in `execution/` — write Python scripts for deterministic tasks (API calls, data processing, etc.).

5. **Use the AI** — open the project in Cursor, Claude, or another AI environment. The agent instructions in `AGENTS.md` (and mirrors) tell the AI how to read directives, call your scripts, and self-correct when things break.

## Key Principles

- **Check for tools first** — Before writing new code, see if a script already exists in `execution/`.
- **Self-anneal** — When something breaks, fix it, update the script, test, and update the directive with what you learned.
- **Directives are living documents** — Update them as you discover API limits, better approaches, or edge cases.

## Deliverables vs Intermediates

- **Deliverables** — Cloud-based outputs (Google Sheets, Slides, etc.) that users access directly.
- **Intermediates** — Temporary files in `.tmp/` used during processing. Never commit; always regenerated.
