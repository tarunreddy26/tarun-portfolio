---
title: "Semiconductor Demand Forecasting"
slug: "semiconductor-forecasting"
summary: "A time-series forecasting system that predicts chip demand volatility across a global supply chain, achieving a 15% improvement in forecast accuracy and projecting $200k in annual carrying cost reduction."
coverImage: "/images/projects/semiconductor-forecasting.webp"
tags: ["Python", "Prophet", "GCP", "BigQuery", "ETL", "Supply Chain", "Time-Series"]
date: "2024-11"
featured: true
problem: "A semiconductor supply chain team was managing inventory across siloed systems with no centralized demand signal, leading to overstock, stockouts, and reactive procurement decisions."
solution: "Architected an end-to-end data pipeline on GCP to consolidate siloed inventory data into a centralized BigQuery warehouse, then built a Prophet-based time-series forecasting model to predict chip demand volatility and optimize inventory reorder points."
outcome: "15% improvement in forecast accuracy over the existing baseline. Projected $200k annual reduction in carrying costs. Maintained a 99% service level by eliminating stockouts on critical SKUs."
githubUrl: ""
demoUrl: ""
---

## Overview

The semiconductor industry is defined by demand volatility. Chip demand can swing dramatically based on consumer electronics cycles, automotive demand, geopolitical events, and technology transitions. Companies that can forecast demand accurately gain a significant competitive advantage — they avoid expensive overstock while maintaining the service levels their customers require.

This project addresses that challenge by building a data infrastructure and forecasting system from the ground up.

## Data Infrastructure: The BigQuery Pipeline

Before any forecasting could happen, the data needed to be centralized. Inventory data was scattered across:
- ERP systems (SAP) with order history
- Warehouse management systems with real-time stock levels
- Supplier portals with lead time data
- Excel spreadsheets maintained by individual procurement managers

**The ETL Pipeline (GCP)**

Built an automated ETL pipeline on Google Cloud Platform:
1. **Extract** — Cloud Scheduler triggers Cloud Functions to pull data from each source system via APIs and SFTP
2. **Transform** — Data cleaning, deduplication, and schema normalization using Python (Pandas) in Cloud Functions
3. **Load** — Transformed data lands in partitioned BigQuery tables, organized by SKU, region, and time period

This consolidation gave the team their **first single source of truth** for inventory data, replacing scattered spreadsheets and manual reconciliation.

## Forecasting Model: Prophet

**Why Prophet?**

Facebook's Prophet library was chosen over ARIMA or LSTM for several reasons:
- Handles the **multiple seasonality** present in chip demand (weekly, quarterly, annual)
- Robust to **missing data** and outliers — common in supply chain datasets
- **Interpretable components** — trend, seasonality, and holiday effects are decomposable and explainable to non-technical stakeholders
- Fast to train and tune, enabling rapid iteration

**Model Design**

Each SKU was modeled independently (hierarchical forecasting). Key design choices:
- **Regressors:** Added external regressors including consumer electronics release calendars and macroeconomic indicators (PMI, industrial production index)
- **Seasonality:** Enabled custom quarterly seasonality to capture semiconductor industry cycles
- **Changepoint detection:** Tuned changepoint prior scale to balance flexibility with overfitting on volatile demand series

**Forecast Horizon**

The model generates 12-week forward forecasts with 80% and 95% prediction intervals, giving procurement teams a confidence range for their orders rather than a single point estimate.

## Inventory Optimization

Using the forecast outputs, a reorder point optimization model was built:
- **Reorder point** = Expected demand during lead time + Safety stock
- Safety stock was calculated dynamically using the forecast's prediction intervals — wider intervals (higher uncertainty) → more safety stock
- This replaced static, manually-set reorder points that hadn't been updated in years

## Results

- **15% improvement** in forecast accuracy (MAPE) compared to the team's existing moving-average baseline
- **$200k projected annual reduction** in carrying costs from eliminating excess safety stock
- **99% service level maintained** — no stockouts on critical SKUs after optimization
- The BigQuery pipeline replaced 4 manual data reconciliation processes, saving ~8 hours/week of analyst time

## Key Learnings

The biggest lesson was that **data infrastructure is 80% of the work**. The Prophet model itself was implemented in a few hundred lines of Python. The hard part was building a reliable, automated pipeline that produced clean, consistent data — because a forecasting model is only as good as its inputs.
