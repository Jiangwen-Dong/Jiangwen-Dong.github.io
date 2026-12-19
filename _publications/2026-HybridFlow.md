---
title: "HybridFlow: Resource-Adaptive Subtask Routing for Efficient Edge-Cloud LLM Inference"
short_title: "HybridFlow"
finding: "Across four reasoning benchmarks, routing individual subtasks between local and cloud models reduced latency and cloud API usage while keeping accuracy competitive."
bibtexurl: /assets/bibtex/hybridflow.bib
figure: /images/publications/hybridflow.svg
figure_alt: "HybridFlow decomposes a query into subtasks and routes each one to an edge or cloud model."
codeurl: https://github.com/WanyuGroup/ICML2026_HybridFlow
collection: publications
category: conferences
permalink: /publication/2026-hybridflow.html
excerpt: "HybridFlow breaks a query into subtasks and routes them between edge and cloud models to reduce latency and token use."
date: 2026-07-06
venue: "ICML"
ccf_rank: A
authors:
  - Jiangwen Dong
  - Jiayu Li
  - Tianhang Zheng
  - Wanyu Lin
paperurl: &arxiv "https://arxiv.org/abs/2512.22137"
redirect_to: *arxiv
citation: 'Dong, Jiangwen, Jiayu Li, Tianhang Zheng, and Wanyu Lin. "HybridFlow: Resource-Adaptive Subtask Routing for Efficient Edge-Cloud LLM Inference." ICML 2026.'
---

HybridFlow breaks a query into subtasks and routes them between edge and cloud models to reduce latency and token use.

## Framework

<figure class="pub-figure">
  <img src="{{ '/images/hybridflow-fig1.png' | relative_url }}" alt="HybridFlow pipeline from query decomposition through edge and cloud task routing" width="753" height="330">
  <figcaption class="pub-figure-caption">An edge-side planner decomposes a query into a DAG of subtasks for parallel execution. A lightweight router scores each subtask and assigns it to the edge model or the cloud model.</figcaption>
</figure>
