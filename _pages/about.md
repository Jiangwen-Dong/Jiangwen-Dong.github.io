---
permalink: /
layout: default
description: "Jiangwen Dong, PhD student at PolyU, researches graph-driven multi-agent reasoning and efficient LLM inference across edge and cloud devices."
redirect_from:
  - /about/
  - /about.html
---

<main id="main-content" class="site-frame homepage">
  <aside class="home-profile" aria-label="Profile and contact">
    <img class="home-portrait" src="{{ '/images/portrait.webp' | relative_url }}" alt="Portrait of {{ site.author.name | escape }}" width="640" height="640" fetchpriority="high">
    <div class="home-profile-info">
      <h1>{{ site.author.name | escape }}</h1>
      <p class="home-role">PhD student at {{ site.author.employer | escape }}</p>
      <p class="home-location"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> {{ site.author.location | escape }}</p>
      <ul class="home-profile-links" aria-label="Contact and profiles">
        <li><a href="mailto:{{ site.author.email }}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email</a></li>
        <li><a href="{{ site.author.googlescholar | escape }}"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Google Scholar</a></li>
        <li><a href="https://github.com/{{ site.author.github }}"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a></li>
        <li class="home-profile-cv"><a href="{{ '/cv/Jiangwen-Dong-CV.pdf' | relative_url }}" aria-label="CV (PDF)"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i> CV</a></li>
      </ul>
      <div class="home-visitor-globe" role="group" aria-label="Visitor globe">
        <!-- The account's Map Widget key also records visits for this globe. -->
        <script id="mmvst_globe" src="https://mapmyvisitors.com/globe.js?d=IWswp0F54j-s8Nf1MqqscV_2hpIJKmR1LaGGnuJd-Zw" defer></script>
      </div>
      <img class="home-pageview-count" src="https://hits.sh/jiangwen-dong.github.io.svg?view=total&amp;label=Total%20views&amp;color=0b7469&amp;labelColor=34455c" alt="Total homepage pageviews" height="20" referrerpolicy="no-referrer">
    </div>
  </aside>

  <div class="home-content">
    {% assign bandmas = site.publications | where: "url", "/publication/2026-bandmas.html" | first %}
    {% assign hybridflow = site.publications | where: "url", "/publication/2026-hybridflow.html" | first %}
    {% assign s_dag = site.publications | where: "url", "/publication/2026-s-dag.html" | first %}

    <section class="home-section" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About Me</h2>
      <p class="home-intro">I’m a Ph.D. student at <a href="https://www.polyu.edu.hk/">The Hong Kong Polytechnic University (PolyU)</a>.</p>
      <p>I study how language models with different strengths can work together to solve reasoning tasks efficiently. In <a href="{{ s_dag.paperurl | escape }}">S-DAG</a>, we use a graph of subject dependencies to coordinate specialized models. In <a href="{{ hybridflow.paperurl | escape }}">HybridFlow</a>, we schedule subtasks across edge and cloud models to reduce latency and token use.</p>
      <p>I’m also interested in how continual learning and federated personalization can help multi-agent systems adapt to new tasks and users.</p>
    </section>

    <section class="home-section" id="news" aria-labelledby="news-title">
      <h2 id="news-title"><span class="section-icon" aria-hidden="true">🔥</span> News</h2>
      <ul class="dated-list">
        <li><time datetime="2026-12">2026.12</time><span><span aria-hidden="true">🎉</span> One first-author paper, <a href="{{ bandmas.paperurl | escape }}">BANDMAS</a>, was accepted at IEEE INFOCOM 2027!</span></li>
        <li><time datetime="2026-05">2026.05</time><span><span aria-hidden="true">🎉</span> One first-author paper, <a href="{{ hybridflow.paperurl | escape }}">HybridFlow</a>, was accepted at ICML 2026!</span></li>
        <li><time datetime="2025-12">2025.12</time><span><span aria-hidden="true">🎉</span> One first-author paper, <a href="{{ s_dag.paperurl | escape }}">S-DAG</a>, was accepted at AAAI 2026!</span></li>
      </ul>
    </section>

    <section class="home-section" id="work-in-progress" aria-labelledby="work-in-progress-title">
      <h2 id="work-in-progress-title"><span class="section-icon" aria-hidden="true">🛠️</span> Work in Progress</h2>
      <ul class="project-list">
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/awesome-codex">Awesome Codex</a></h3>
          <p>An independent handbook for the Codex CLI, with runnable exercises, Rust source walkthroughs, and links to upstream tests.</p>
        </li>
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/Awesome-Multiagent-Systems">Awesome Multiagent Systems</a></h3>
          <p>An ongoing reading list on multi-agent coordination, learning, applications, and evaluation, with links to code and data when available.</p>
        </li>
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/privacy-preserving-federated-llm">Privacy-Preserving Federated LLM Fine-Tuning</a></h3>
          <p>Studies how organizations can jointly fine-tune language models for intent classification while keeping training data local and protecting individual records with differential privacy.</p>
        </li>
      </ul>
    </section>

    <section class="home-section" id="publications" aria-labelledby="publications-title">
      <h2 id="publications-title"><span class="section-icon" aria-hidden="true">📝</span> Publications</h2>
      {% assign years = site.publications | reverse | group_by_exp: "paper", "paper.date | date: '%Y'" %}
      {% for year in years %}
        {% assign publications = year.items | where_exp: "paper", "paper.category != 'preprints'" %}
        {% assign preprints = year.items | where: "category", "preprints" %}
        {% assign papers = publications | concat: preprints %}
        <h3 class="publication-year">{{ year.name }}</h3>
        <ul class="publication-list">
          {% for paper in papers %}
            {% include publication-entry.html paper=paper %}
          {% endfor %}
        </ul>
      {% endfor %}
    </section>

    <section class="home-section" id="honors-and-awards" aria-labelledby="awards-title">
      <h2 id="awards-title"><span class="section-icon" aria-hidden="true">🎖️</span> Honors and Awards</h2>
      {% include awards-list.html %}
    </section>

    <section class="home-section" id="education" aria-labelledby="education-title">
      <h2 id="education-title"><span class="section-icon" aria-hidden="true">📖</span> Education</h2>
      <ul class="dated-list education-list">
        {% for degree in site.data.cv.education %}
          <li>
            <span class="date-range"><time datetime="{{ degree.startDate | escape }}">{{ degree.startDate | replace: '-', '.' }}</time> ~ {% if degree.endDate %}<time datetime="{{ degree.endDate | escape }}">{{ degree.endDate | replace: '-', '.' }}</time>{% else %}present{% endif %}</span>, {{ degree.studyType | escape }}, {{ degree.institution | escape }}{% if degree.gpa %}, GPA {{ degree.gpa | escape }}{% endif %}
          </li>
        {% endfor %}
      </ul>
    </section>
  </div>
</main>
