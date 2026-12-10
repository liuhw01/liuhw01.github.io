---
permalink: /publication/
title: "Full List of Publications"
excerpt: ""
layout: homepage
redirect_from:
  - /publication.html
---

{% assign fallback_revision = site.time | date: '%s' %}
{% assign archive_revision = site.github.build_revision | default: fallback_revision %}
{% assign bibtex_url = site.bibtex | relative_url %}

<div id="publication-archive" data-bibtex="{{ bibtex_url }}?v={{ archive_revision }}">
  <p><a href="{{ bibtex_url }}?v={{ archive_revision }}">Download the bibliography (BibTeX)</a></p>
  <div class="archive-records"></div>
</div>

<h2 id="project-collaborations">Project Collaborations</h2>
<ul>
  <li class="archive-citation">
    <a href="https://arxiv.org/abs/2401.01207">DiffSFSR: Towards a Simultaneous and Granular Identity-Expression Control in Personalized Face Generation</a>
    <p>CVPR 2024 · Project collaboration</p>
    <p><a href="https://diffsfsr.github.io/">Project</a></p>
  </li>
</ul>

<script defer src="{{ '/assets/js/bibtex_js.js' | relative_url }}?v={{ archive_revision }}"></script>
<script defer src="{{ '/assets/js/publication-archive.js' | relative_url }}?v={{ archive_revision }}"></script>
