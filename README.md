# 🧠 Documentation is MEMORY for the LLM
*A practical system for AI-assisted software development.*

This repo contains the **Prompt Structure Kit** — a drop‑in `/docs` directory that turns documentation into **persistent memory** for LLMs.

**Layers**
```
/docs
├── 00-context     # WHY + WHAT exists right now
├── 01-product     # WHAT the product must do
├── 02-features    # HOW features are designed & built
├── 03-logs        # MEMORY: what changed and why
└── 04-process     # HOW humans + LLMs work with this system
```

Quickstart:
1) Copy `/docs` into your project.  
2) Fill `00-context/` and `01-product/prd.md`.  
3) Duplicate `02-features/feature-template` for your first feature.  
4) Use `04-process/llm-prompts.md` to run daily/weekly AI workflows.

— Created by **Terry Carson / CPIprint**

