---
title: "HybridFlow: Adaptive Task Scheduling for Fast and Token-Efficient LLM Inference in Edge-Cloud Collaboration"
collection: publications
category: conferences
permalink: /publication/2026-hybridflow.html
excerpt: "HybridFlow breaks a query into subtasks and routes them between edge and cloud models to reduce latency and token use."
date: 2026-01-20
venue: "ICML"
authors:
  - Jiangwen Dong
  - Jiayu Li
  - Wanyu Lin
paperurl: &arxiv "https://arxiv.org/abs/2512.22137"
redirect_to: *arxiv
citation: 'Dong, Jiangwen, Jiayu Li, and Wanyu Lin. "HybridFlow: Adaptive Task Scheduling for Fast and Token-Efficient LLM Inference in Edge-Cloud Collaboration." ICML 2026.'
---

HybridFlow breaks a query into subtasks and routes them between edge and cloud models to reduce latency and token use.

## Framework

<figure class="pub-figure">
  <img src="{{ '/images/hybridflow-fig1.png' | relative_url }}" alt="HybridFlow pipeline from query decomposition through edge and cloud task routing" width="753" height="330">
  <figcaption class="pub-figure-caption">An edge-side planner decomposes a query into a DAG of subtasks for parallel execution. A lightweight router scores each subtask and assigns it to the edge model or the cloud model.</figcaption>
</figure>
