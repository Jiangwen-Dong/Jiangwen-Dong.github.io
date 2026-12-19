---
permalink: /
layout: default
header:
  image: portrait.webp
redirect_from:
  - /about/
  - /about.html
---

<main id="main-content" class="site-frame homepage">
  <aside class="home-profile" aria-label="Profile and contact">
    <img class="home-portrait" src="{{ '/images/portrait.webp' | relative_url }}" alt="Portrait of {{ site.author.name | escape }}" width="640" height="640" fetchpriority="high">
    <div class="home-profile-info">
      <h1>{{ site.author.name | escape }}</h1>
      <p class="home-role">Ph.D. student at {{ site.author.employer | escape }}</p>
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
        <script>
          const globeContainer = document.currentScript.parentElement;
          new MutationObserver((changes, observer) => {
            const link = globeContainer.querySelector('a');
            if (!link) return;
            link.setAttribute('aria-label', 'View visitor statistics on MapMyVisitors');
            observer.disconnect();
          }).observe(globeContainer, { childList: true, subtree: true });
        </script>
      </div>
      <img class="home-pageview-count" src="https://hits.sh/jiangwen-dong.github.io.svg?view=total&amp;label=Total%20views&amp;color=164583&amp;labelColor=34455c" alt="Total homepage views" height="20" referrerpolicy="no-referrer" onerror="this.remove()">
    </div>
  </aside>

  <div class="home-content">
    {% assign eig = site.publications | where: "url", "/publication/2026-evolving-idea-graphs.html" | first %}
    {% assign bandmas = site.publications | where: "url", "/publication/2026-bandmas.html" | first %}
    {% assign hybridflow = site.publications | where: "url", "/publication/2026-hybridflow.html" | first %}
    {% assign s_dag = site.publications | where: "url", "/publication/2026-s-dag.html" | first %}

    <section class="home-section" id="about" aria-labelledby="about-title">
      <h2 id="about-title">About Me</h2>
      <p class="home-intro">Hi! My name is Jiangwen Dong. I’m a Ph.D. student at <a href="https://www.polyu.edu.hk/">The Hong Kong Polytechnic University (PolyU)</a>.</p>
      <p>I work on <strong>AI infrastructure</strong> for large language models (LLMs). My research focuses on <strong>efficient LLM inference</strong>, especially how to split work between edge devices and the cloud to reduce latency and cost while maintaining accuracy.</p>
      <p>My work on <strong>Agentic AI</strong> focuses on multi-agent systems. I study how to assign subtasks to models with different strengths and how agents can share useful information when bandwidth is limited. I’m also interested in continual learning and federated personalization.</p>
    </section>

    <section class="home-section" id="news" aria-labelledby="news-title">
      <h2 id="news-title"><span class="section-icon" aria-hidden="true">🔥</span> News</h2>
      <ul class="dated-list">
        <li><time datetime="2026-12">2026.12</time> <span><span aria-hidden="true">🎉</span> <strong>ICLR 2027</strong> accepted my first-author paper <a href="{{ eig.paperurl | escape }}">EIG</a>!</span></li>
        <li><time datetime="2026-12">2026.12</time> <span><span aria-hidden="true">🎉</span> <strong>IEEE INFOCOM 2027</strong> accepted my first-author paper <a href="{{ bandmas.paperurl | escape }}">BANDMAS</a>!</span></li>
        <li><time datetime="2026-05">2026.05</time> <span><span aria-hidden="true">🎉</span> <strong>ICML 2026</strong> accepted my first-author paper <a href="{{ hybridflow.paperurl | escape }}">HybridFlow</a>!</span></li>
        <li><time datetime="2025-11">2025.11</time> <span><span aria-hidden="true">🎉</span> <strong>AAAI 2026</strong> accepted <a href="{{ s_dag.paperurl | escape }}">S-DAG</a>! Zehui Lin and I share first authorship.</span></li>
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
      <dialog id="figure-viewer" aria-labelledby="figure-title">
        <div class="figure-panel">
          <form method="dialog">
            <h3 id="figure-title">Framework</h3>
            <button aria-label="Close figure"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
          </form>
        </div>
      </dialog>
      <script type="module" src="{{ '/assets/js/publication-figures.js' | relative_url }}"></script>
    </section>

    <section class="home-section" id="work-in-progress" aria-labelledby="work-in-progress-title">
      <h2 id="work-in-progress-title"><span class="section-icon" aria-hidden="true">🛠️</span> Selected Projects</h2>
      <ul class="project-list">
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/awesome-codex">Awesome Codex</a></h3>
          <p>An independent <a href="https://jiangwen-dong.github.io/awesome-codex/">handbook on the Codex CLI</a> with hands-on exercises, Rust walkthroughs, and links to the tests behind each example.</p>
        </li>
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/Awesome-Multiagent-Systems">Awesome Multiagent Systems</a></h3>
          <p>A reading list on how agents coordinate, learn, and solve tasks together. Each entry summarizes a paper and links to code and data when available.</p>
        </li>
        <li>
          <h3><a href="https://github.com/Jiangwen-Dong/privacy-preserving-federated-llm">Privacy-Preserving Federated LLM Fine-Tuning</a></h3>
          <p>I compare local and federated training for intent classification with language models. The experiments use differential privacy to protect individual records.</p>
        </li>
      </ul>
    </section>

    <section class="home-section" id="honors-and-awards" aria-labelledby="awards-title">
      <h2 id="awards-title"><span class="section-icon" aria-hidden="true">🎖️</span> Honors and Awards</h2>
      {% include awards-list.html %}
    </section>

    <section class="home-section" id="academic-service" aria-labelledby="service-title">
      <h2 id="service-title"><span class="section-icon" aria-hidden="true">🤝</span> Academic Service</h2>
      <p><strong>Reviewer</strong>, <a href="https://cvpr.thecvf.com/">IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)</a></p>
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
