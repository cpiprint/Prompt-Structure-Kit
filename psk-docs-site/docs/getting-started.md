---
layout: page
title: Getting Started
permalink: /getting-started
---

## Install / Use

1. Download the latest **PSK** release.
2. Unzip and run:
   ```bash
   ./setup.sh
   ```
3. Initialize your 4-layer docs:
   ```bash
   mkdir -p docs/{layers,guide,assets}
   ```

## Folder Map (suggested)
```
/context/        # vision.md, assumptions.md, system-state.md
/product/        # PRD.md (single source of truth)
/features/       # each feature folder with spec, tech design, tasks, test plan
/logs/           # decisions-log.md, bugs.md, validation.md
```

## Philosophy
> AI forgets what we don’t document.  
> **Build systems that remember why.**