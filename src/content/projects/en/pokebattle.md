---
title: PokeBattle Insight
description: Look up Pokémon by type or generation and compare their six base stats.
category: software
repository: https://github.com/zzXavier/PokeBattle
---

PokeBattle Insight is a full-stack Pokémon analytics and battle evaluation platform. I built a data workflow that transforms raw Pokémon records into structured, queryable features and presents the results through an interactive dashboard.

## Data processing and analysis

- Cleaned and normalized Pokémon attributes with pandas and NumPy, including missing values, numeric fields, types, generations, and battle statistics.
- Compared grouped statistics, rankings, distributions, correlations, and multidimensional attributes.
- Designed dashboard views for type strength, generation distributions, strongest Pokémon rankings, scatterplots, and six-stat correlation heatmaps.
- Built reusable FastAPI endpoints for filtering, querying, evaluating, and presenting results.

## Modeling

- Trained a random forest classifier to estimate legendary potential from battle-stat profiles.
- Applied K-means clustering to identify battle-role patterns.
- Implemented normalized Euclidean-distance matching to find Pokémon with similar stat profiles.

## Tech stack

Python, pandas, NumPy, scikit-learn, FastAPI, SQLite, React, and Vite.
