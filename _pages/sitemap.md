---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

## Pages

<ul>{% for link in site.data.navigation.main %}<li><a href="{{ link.url | relative_url }}">{{ link.title }}</a></li>{% endfor %}</ul>

## Publications

<ul>{% for doc in site.publications %}<li><a href="{{ doc.url | relative_url }}">{{ doc.title }}</a></li>{% endfor %}</ul>

## Research notes

<ul>{% for doc in site.pages %}{% if doc.research_note %}<li><a href="{{ doc.url | relative_url }}">{{ doc.title }}</a></li>{% endif %}{% endfor %}</ul>

## Research

[One-step image editing](/research/image-editing/)

{% assign listed_projects = site.projects | where_exp: "project", "project.sitemap != false" %}
<ul>{% for doc in listed_projects %}<li><a href="{{ doc.url | relative_url }}">{{ doc.title }}</a></li>{% endfor %}</ul>

[XML sitemap](/sitemap.xml)
