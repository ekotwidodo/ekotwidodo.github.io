---
title: "ClickHouse Query Tool Starter"
description: "Modern web-based SQL query tool for ClickHouse with a responsive UI, saved query management, and data export capabilities."
date: 2026-04-16
status: "completed"
technologies:
  - "Python"
  - "FastAPI"
  - "ClickHouse"
  - "CodeMirror"
  - "Bootstrap 5"
role: "Developer"
image: ""
demoUrl: ""
repoUrl: "https://github.com/ekotwidodo/clickhouse-query-tool-starter"
featured: false
draft: false
---

## Overview

ClickHouse Query Tool Starter is a lightweight web console for exploring and querying ClickHouse databases. It pairs a FastAPI backend with a Bootstrap 5 frontend so analysts can run SQL, inspect results, and export data without a desktop client.

## Features

- **SQL editor** — CodeMirror-powered editor with syntax highlighting, line numbers, auto-completion, and `Ctrl+Enter` execution.
- **Saved queries** — store, view, load, edit, and delete named queries with created and last-used timestamps, backed by a TOML configuration file.
- **Data export** — download query results as CSV, Excel, or Parquet via Pandas and PyArrow.
- **Responsive UI** — Bootstrap 5 layout with sticky result headers, execution timer, and loading feedback on desktop and mobile.
- **Configuration** — database credentials live in a gitignored `config.toml`, with `config.toml.example` as a template.

## Architecture

The browser talks to FastAPI (`app.py`), which delegates connection, query execution, and formatting to small modules (`config`, `database`, `query`, `formatter`) before returning results to the frontend. The project uses `uv` for dependency management.
