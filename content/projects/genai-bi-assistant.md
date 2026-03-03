---
title: "Generative AI BI Assistant"
slug: "genai-bi-assistant"
summary: "A RAG-powered BI assistant that lets non-technical stakeholders query SQL databases using plain English, eliminating 15+ hours of manual reporting every week."
coverImage: "/images/projects/genai-bi-assistant.webp"
tags: ["Python", "LangChain", "OpenAI API", "RAG", "Docker", "GCP", "SQL"]
date: "2025-06"
featured: true
problem: "Business analysts spent 15+ hours per week writing ad-hoc SQL queries and manually building reports, creating a bottleneck every time a stakeholder needed data."
solution: "Built a Retrieval-Augmented Generation (RAG) pipeline using LangChain and OpenAI's GPT-4 API that translates natural language questions into SQL, executes them against the database, and returns formatted answers. Containerized with Docker and deployed on GCP Cloud Run for secure, scalable access."
outcome: "Reduced weekly manual reporting time by 15+ hours. Non-technical stakeholders could self-serve data without IT tickets. Achieved sub-3-second average query response time in production."
githubUrl: ""
demoUrl: ""
---

## Overview

Enterprise data teams face a common bottleneck: valuable business data sits locked behind SQL, accessible only to engineers. Non-technical stakeholders — executives, product managers, operations teams — must wait hours or days for a report, even for simple questions like "How many orders shipped last week?"

This project solves that bottleneck by building a conversational BI assistant that speaks plain English.

## Architecture

The system uses a **Retrieval-Augmented Generation (RAG)** architecture:

1. **Schema Retrieval** — At query time, the system retrieves the relevant database schema (table names, column names, relationships) from a vector store, so the LLM has the context it needs to write accurate SQL.
2. **SQL Generation** — LangChain orchestrates a GPT-4 prompt chain that converts the user's natural language question into a syntactically correct SQL query.
3. **Query Execution** — The generated SQL is executed against the target database (PostgreSQL/BigQuery).
4. **Answer Synthesis** — The raw query results are passed back to the LLM, which formats them into a clear, human-readable summary with source citations.

## Technical Implementation

**LangChain Chain Design**

The pipeline uses LangChain's `SQLDatabaseChain` as a foundation, extended with a custom prompt template that enforces safety (read-only queries) and improves accuracy by injecting schema context dynamically.

**Docker + GCP Deployment**

The application is packaged as a Docker container and deployed to **GCP Cloud Run**, a fully managed serverless container platform. This means:
- No servers to manage — GCP auto-scales on demand
- Secure access via Google IAM authentication
- Environment variables (API keys, DB credentials) stored in GCP Secret Manager — never hardcoded

**Safety Guardrails**

- SQL generation is restricted to `SELECT` statements only — no writes, updates, or deletes
- Input sanitization prevents prompt injection attacks
- Query timeout limits prevent runaway queries from impacting production databases

## Results

- **15+ hours saved per week** across the analytics team
- Non-technical users could answer their own data questions without filing IT requests
- Sub-3-second average end-to-end response time in production
- Zero security incidents in the deployment period

## Key Learnings

The hardest part was not the LLM integration — it was **schema context management**. Large databases with 100+ tables quickly exceed LLM context windows. The solution was a vector similarity search over the schema to retrieve only the 5-10 most relevant tables per query, dramatically improving both accuracy and speed.
