---
title: PokeBattle Insight 数据分析平台
description: 按属性和世代查宝可梦，比较它们的六项能力值。
category: software
repository: https://github.com/zzXavier/PokeBattle
---

PokeBattle Insight 是一个全栈宝可梦数据分析和对战评估平台。我将原始记录转换为可查询的结构化特征，并通过交互仪表盘呈现分析结果。

## 数据处理与分析

- 使用 pandas 和 NumPy 清洗和标准化属性数据，处理缺失值、数值字段、属性、世代与对战数值。
- 从分组统计、排名、分布、相关性及多维数值对比分析数据。
- 设计属性强度、世代分布、最强宝可梦排名、散点图和六维能力相关性热力图等视图。
- 用 FastAPI 构建可复用的筛选、查询、评估和结果展示接口。

## 建模

- 训练随机森林分类器，根据对战数值估计成为传说宝可梦的可能性。
- 使用 K-means 聚类探索对战角色的数值特征。
- 基于归一化后特征的欧氏距离，查找能力分布相似的宝可梦。

## 技术栈

Python、pandas、NumPy、scikit-learn、FastAPI、SQLite、React 和 Vite。
