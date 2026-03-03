---
title: "Predictive Credit Risk Modeling"
slug: "credit-risk-modeling"
summary: "A machine learning credit risk assessment tool that predicts loan default probability with 92% accuracy across 50,000+ records, giving senior stakeholders real-time portfolio health insights."
coverImage: "/images/projects/credit-risk-modeling.webp"
tags: ["Python", "Scikit-learn", "Pandas", "NumPy", "Power BI", "SQL", "Machine Learning"]
date: "2025-03"
featured: true
problem: "Credit teams relied on manual, rule-based scoring methods that were slow, inconsistent, and unable to capture complex patterns across large loan portfolios."
solution: "Built an end-to-end ML pipeline in Python using Scikit-learn to predict loan default probability. Implemented automated feature engineering to reduce data prep time by 40%, and visualized risk-weighted assets in Power BI for senior stakeholders."
outcome: "Achieved 92% model accuracy on a dataset of 50,000+ records. Reduced manual data preparation time by 40%. Delivered a Power BI dashboard giving leadership real-time default exposure insights."
githubUrl: ""
demoUrl: ""
---

## Overview

Credit risk assessment is one of the most data-rich problems in finance. Traditional rule-based scoring systems — like simple credit score thresholds — miss complex patterns and interaction effects between variables. Machine learning can capture these patterns at scale, leading to more accurate and consistent risk decisions.

This project builds a full ML pipeline from raw loan data to a production-ready scoring model, with interactive dashboards for stakeholder communication.

## Data & Feature Engineering

**Dataset:** 50,000+ historical loan records with features including:
- Borrower demographics (income, employment length, debt-to-income ratio)
- Loan characteristics (amount, interest rate, loan purpose, term)
- Credit history (credit score, delinquency history, number of open accounts)
- Payment behavior (on-time payments, missed payments, balance utilization)

**Automated Feature Engineering Pipeline**

A key design decision was building an automated feature engineering pipeline rather than doing manual one-off transformations. This pipeline:
- Handles missing values using median imputation for numerical features and mode imputation for categorical features
- Creates interaction features (e.g., debt-to-income × loan amount) that capture risk signals missed by individual variables
- Encodes categorical variables using target encoding (more powerful than one-hot encoding for high-cardinality features)
- Normalizes numerical features using `StandardScaler` so regularization applies uniformly

This automation **reduced manual data preparation time by 40%** and made the pipeline reproducible for new loan batches.

## Model Development

**Algorithm Selection**

Three models were evaluated:
1. **Logistic Regression** — Baseline, interpretable, 84% accuracy
2. **Random Forest** — Strong feature interaction capture, 89% accuracy
3. **Gradient Boosting (XGBoost)** — Best performance, **92% accuracy**, chosen for production

**Handling Class Imbalance**

Default events are rare (~8% of the dataset), creating class imbalance. Used **SMOTE (Synthetic Minority Over-sampling Technique)** to balance the training set, which significantly improved recall on the minority class (actual defaults) — the most important metric for a credit risk model.

**Evaluation Metrics**

Beyond accuracy, the model was evaluated on:
- **AUC-ROC: 0.96** — strong discrimination between defaulters and non-defaulters
- **Precision-Recall AUC: 0.91** — reliable performance even under class imbalance
- **KS Statistic: 0.74** — standard credit industry benchmark, indicates strong model separation

## Power BI Dashboard

The model's outputs were integrated into a **Power BI dashboard** for senior leadership, featuring:
- Portfolio-level default exposure heatmap by risk tier
- Risk-weighted asset distribution by loan purpose and geography
- Monthly trend of predicted default probability across the portfolio
- Individual borrower risk drill-through for loan officers

Advanced DAX measures were written to calculate risk-weighted assets dynamically based on model probability scores.

## Results

- **92% prediction accuracy** on the held-out test set
- **40% reduction** in manual data preparation time via the automated pipeline
- Real-time default exposure visibility for senior stakeholders
- Model ready for production scoring of new loan applications

## Key Learnings

The most impactful decision was choosing the right evaluation metric for the business context. Optimizing for accuracy alone would have produced a model that simply predicted "no default" 92% of the time. Switching to a precision-recall focus — and using SMOTE for class balance — produced a model that was actually useful for identifying at-risk borrowers.
