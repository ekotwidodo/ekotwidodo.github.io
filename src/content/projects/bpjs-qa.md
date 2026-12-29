---
title: "BPJS-QA"
description: "Retrieval-Augmented Generation system that answers questions about BPJS by retrieving relevant knowledge base entries and grounding responses in them."
date: 2025-01-01
status: "completed"
technologies:
  - "Python"
  - "Flask"
  - "RAG"
  - "MySQL"
  - "Sentence-Transformers"
role: "Developer"
image: ""
demoUrl: ""
repoUrl: "https://github.com/ekotwidodo/BPJS-QA"
featured: false
draft: false
---

## Overview

BPJS-QA is a question-answering system for BPJS information built on Retrieval-Augmented Generation. Questions are embedded, matched against a knowledge base, and passed with the retrieved context to a language model to produce grounded answers instead of unsupported completions.

## How it works

Knowledge base entries (`bpjs_kb.csv`) are embedded with Sentence-Transformers and stored in MySQL. When a question arrives, the Flask `/chat` endpoint retrieves the most relevant entries and calls `perform_rag` to generate an answer through an OpenAI-compatible provider — the reference setup uses `google/gemma-3-27b-it:free` via OpenRouter, with Ollama available as a local alternative.

## Components

- **Flask app** — renders the chat interface and exposes `/chat` and `/embedding` endpoints.
- **Knowledge embedding** — batch embedding pipeline for populating the vector store.
- **Services and config** — database connection, retrieval, and model provider settings loaded from `.env`.
- **Packaging** — managed with `uv`; run with `flask --app app.py --debug run`.
