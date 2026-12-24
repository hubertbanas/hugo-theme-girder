---
title: Gallery
description: A page of photos, the first one large.
layout: gallery
# Rows instead of square thumbnails: photos per row (the last number repeats)
# and their height in px.
gallery_rows: [3, 3]
gallery_height: 300
# The photos are this folder's own. (Here the demo borrows them from
# assets/images/pages/ through a module mount in hugo.toml, so they aren't
# stored twice; a site puts its photos in the folder.) Captions, the first
# match wins:
resources:
  - src: concrete-bridge.jpg
    title: Lorem ipsum, a concrete bridge
  - src: bridge-cables.jpg
    title: Dolor sit amet, bridge cables
  - src: facade.jpg
    title: Consectetur, a facade
  - src: concrete-fins.jpg
    title: Adipiscing elit, concrete fins
  - src: tubes.jpg
    title: Sed do eiusmod, steel tubes
  - src: barricades.jpg
    title: Tempor incididunt, barricades
  - src: workspace.jpg
    title: Ut labore, a workspace
---

## Lorem ipsum dolor sit amet

A gallery page shows the photos in its folder: the first one large, the rest below. Select a photo to see it full size.
