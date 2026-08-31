---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date }}
slug: "{{ .File.ContentBaseName }}"
summary: ""
hero_image: "hero.jpg"
featured: false
weight: 10
location: ""
camera: ""
tags: []
draft: true
images:
  # Minimal authoring: Camera make/model, lens, focal length, aperture, shutter speed,
  # ISO sensitivity, and year are automatically extracted from image EXIF metadata.
  # Explicitly specify fields only to provide editorial context or manual overrides.
  - file: "01.jpg"
    title: ""
    alt: ""
    caption: ""
    featured: false
---
