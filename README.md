# Grok Builders Mini

A tiny static web tool for turning a rough coding idea into a clean Grok Build prompt card.

## What it does

- Collects a project goal, stack, constraints, and desired output.
- Generates a structured prompt that can be pasted into Grok Build or another coding agent.
- Runs fully in the browser with no build step and no API key.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Why I built it

I wanted a small, honest starter project for experimenting with Grok Build workflows: clear inputs, repeatable prompts, and a simple interface that can grow into a larger builder tool.
