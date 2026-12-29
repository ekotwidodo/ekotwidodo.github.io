---
title: "RAG Arena"
description: "Interactive benchmark and comparison workspace for eight Retrieval-Augmented Generation architectures across multiple document formats."
date: 2026-12-12
status: "completed"
technologies:
  - "Python"
  - "Streamlit"
  - "Chroma"
  - "BM25"
  - "LangGraph"
  - "Sentence-Transformers"
role: "Lead Developer"
image: ""
demoUrl: ""
repoUrl: "https://github.com/ekotwidodo/RAG-arena"
featured: false
draft: false
---

## Overview

RAG Arena is a benchmarking workspace for comparing retrieval strategies on the same corpus and question set. Instead of discussing RAG architectures abstractly, it runs all eight engines side by side, records provenance, and scores answers with deterministic key-fact recall.

## Eight RAG architectures

1. **Naive** — dense retrieval over Chroma.
2. **Filtered** — metadata filtering by file source with collection recovery.
3. **Hybrid** — dense vector retrieval combined with BM25.
4. **Structured SQL** — read-only Text-to-SQL (`SELECT` / `WITH`) over SQLite tables for CSV and XLSX inputs.
5. **Graph RAG** — vector-guided property graph with entity and passage retrieval, IDF hub-node dampening, two-hop traversal, and Cytoscape.js visualization.
6. **Multimodal** — vision question answering over images.
7. **Corrective and Self-Reflective** — relevance grading, query rewriting, and self-reflection loops.
8. **Agentic** — LangGraph router that falls back between Graph RAG and Hybrid retrieval, with a Mermaid workflow diagram.

## Inputs and models

The workspace ingests `.pdf`, `.docx`, `.txt`, `.md`, `.csv`, `.xlsx`, `.png`, and `.jpg` files. Any OpenAI-compatible provider works — OpenAI, OpenRouter, Groq, Ollama, DeepSeek, Gemini, or a custom endpoint — with live-reload `.env` configuration. Embeddings run locally through Sentence-Transformers, defaulting to `BAAI/bge-m3` and supporting multilingual-e5-base/small, `paraphrase-multilingual-MiniLM-L12-v2`, `Qwen3-Embedding-0.6B`, and `bge-small-en-v1.5`.

## Benchmarking

Scoring is based on deterministic Key-Fact Recall against the built-in `benchmarks/indonesia_history_qa.json` set or an uploaded JSON question set. Results are presented as a leaderboard, a question-by-engine matrix, a recommended-engine banner, and per-question breakdowns, with save, load, delete, and multi-LLM comparison stored under `.rag_cache/benchmarks/`. LLM-as-a-Judge scoring and accuracy, latency, and token charts complement the recall metrics.

## Operations

An Indexing Inspector exposes chunks, SQLite tables, knowledge-graph triples, and images for debugging. The interface is bilingual (English/Indonesian) with strict output-language enforcement. The app runs on Streamlit (`uv run streamlit run app.py`, port 18501), ships with Docker Compose, uses `uv` for dependency management, and is tested with `pytest` and `ruff`. Released under the MIT license.
