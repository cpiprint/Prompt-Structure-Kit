---
layout: page
title: Prompting with PSK
permalink: /guide/prompting
---

## Why structure beats “clever prompts”

Prompts are execution. **Documentation is memory.**  
Use the 4 layers to scope the LLM’s world, then hand it *one task at a time*.

### Example handoff prompt
```
You are implementing a single task from PSK.
Context: (paste vision.md + relevant assumptions)
Product truth: (paste PRD slice relevant to this feature)
Feature: (paste dev-tasks.md task #3 only)
Definition of Done: (paste test-plan success criteria)

Implement only what is required for this task.
If missing info, ask a single clarifying question.
```

### Validation loop
- Build → Validate → Log → Adjust → Repeat
- Keep diffs small; update `decisions-log.md`.