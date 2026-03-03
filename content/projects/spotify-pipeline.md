---
title: "Spotify Data Pipeline & Market Trend Analysis"
slug: "spotify-pipeline"
summary: "An automated ETL pipeline that extracts high-volume streaming data from the Spotify API, processes it for trend analysis, and maintains 100% data integrity for downstream visualization."
coverImage: "/images/projects/spotify-pipeline.webp"
tags: ["Python", "GCP", "Spotify API", "ETL", "Pandas", "Data Engineering", "REST API"]
date: "2024-08"
featured: false
problem: "Music industry analysts lacked a reliable, automated way to track streaming trends across artists, genres, and markets — existing tooling required manual exports and was days behind real-time."
solution: "Engineered an automated ETL pipeline using Python and the Spotify Web API, deployed on GCP. The pipeline extracts trending track and artist data on a scheduled basis, applies automated cleaning and transformation, and loads clean datasets for downstream visualization."
outcome: "Fully automated pipeline running on schedule with zero manual intervention. 100% data integrity verified through automated validation checks. Enabled real-time trend analysis across 50+ markets."
githubUrl: ""
demoUrl: ""
---

## Overview

Music streaming data is a rich signal for cultural and commercial trends — what's gaining momentum, what's declining, how preferences differ across regions. But Spotify's API data is raw and unstructured. Turning it into a reliable analytical asset requires a well-engineered data pipeline that handles high volume, API rate limits, schema changes, and data quality issues automatically.

This project builds that pipeline end-to-end.

## Spotify Web API Integration

**Authentication**

The pipeline uses Spotify's **Client Credentials OAuth 2.0 flow** for server-to-server authentication, with automatic token refresh before expiry — the pipeline never fails due to expired auth tokens.

**Data Extraction**

Multiple Spotify API endpoints are queried on a rotating schedule:
- `Get Featured Playlists` — tracks being promoted by Spotify across markets
- `Get Category's Playlists` — genre-level trend signals
- `Get Playlist Tracks` — individual track metadata (artist, album, release date, explicit flag)
- `Get Audio Features` — acoustic features for each track (tempo, energy, danceability, valence, acousticness)
- `Get Artist` — artist metadata and follower counts

**Rate Limit Handling**

Spotify's API enforces rate limits. The pipeline handles this gracefully:
- Exponential backoff with jitter on 429 (Too Many Requests) responses
- Request queuing to stay within rate limits proactively
- Automatic retry logic with configurable max attempts

## Transformation Layer

Raw API responses are JSON with nested structures and inconsistent types. The transformation layer:

1. **Flattens** nested JSON into tabular format using Pandas
2. **Normalizes** data types (date parsing, numeric casting, boolean standardization)
3. **Deduplicates** records — the same track can appear in multiple playlists across multiple runs
4. **Validates** data completeness — tracks missing required fields (ISRC, artist ID) are flagged and logged rather than silently dropped
5. **Enriches** track records by joining audio features to metadata in a single flat table

**Data Quality Checks**

Automated validation assertions run after each transformation:
- No null values in required fields
- Numeric fields within expected ranges (e.g., tempo between 40-220 BPM)
- Referential integrity (every track has a valid artist ID in the artists table)
- Record count reconciliation between API response and loaded rows

These checks ensure **100% data integrity** — if any assertion fails, the pipeline halts and alerts rather than loading corrupted data.

## GCP Infrastructure

- **Cloud Scheduler** — triggers the pipeline on a configurable cron schedule
- **Cloud Functions** — serverless execution of extraction and transformation code
- **Cloud Storage** — raw JSON responses are archived for auditability and reprocessing
- **BigQuery** — final destination for clean, queryable datasets, partitioned by date and market

The serverless architecture means zero infrastructure to manage and near-zero cost at the data volumes involved.

## Results

- **Fully automated** — pipeline runs on schedule with zero manual intervention
- **100% data integrity** — all validation checks pass consistently
- Enabled trend analysis across **50+ Spotify markets** simultaneously
- Raw-to-clean pipeline latency under **5 minutes** per run
- Archive of raw API responses enables backfilling and reprocessing if requirements change

## Key Learnings

API pipelines feel simple until they run in production. The most important investment was in **error handling and observability** — logging every step, capturing raw responses before transformation, and building validation checks that fail loudly rather than silently passing bad data downstream. A pipeline that silently loads corrupt data is worse than one that fails loudly.
