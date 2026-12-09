---
layout: page
title: Tentang
permalink: /tentang/
prose: true
---
{% if site.bio and site.bio != "" %}<p class="page-lead">{{ site.bio | escape }}</p>{% endif %}

<!-- Tulis cerita tentang dirimu di bawah baris ini. Baris kosong memisahkan paragraf. -->


{% include kontak.html %}
