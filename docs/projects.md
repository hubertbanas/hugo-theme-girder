# Projects

A section of projects, each a page bundle with its photos (see [the demo's](../exampleSite/content/projects/)):

```yaml
# content/projects/_index.md
title: Projects
layout: projects
cascade:
  layout: project # every project in the section
```

```yaml
# content/projects/sea-crossing/index.md, beside its photos
title: Sea Crossing
description: A long bridge over open water. # on its card
weight: 1 # the order of the cards, and of previous and next
category: Bridges # or a list: [Buildings, Design]
details:
  - { label: Client, value: Lorem Transit Authority, icon: building }
  - { label: Completed, value: '2024', icon: calendar3 }
resources: # photo captions, as on a gallery page
  - src: 01-sea-bridge.jpg
    title: A long sea crossing
```

- `layout: projects` lists the section's pages as cards: a picture, the title, the categories and the `description`. Buttons above them show one category at a time (with a script; without one every project shows, and there are no buttons). `filter: false` leaves the buttons out. Its own text comes first.
- `layout: project` shows the text beside a "Project details" box: the categories, then each of `details`, with an optional [icon](customizing.md#icons); `value` is Markdown. Below them: the photos in the bundle, as on a gallery page (`gallery_rows`, `gallery_height`), opening in the photo viewer; then links to the previous and next projects.
- The card's picture is the project's `image` (a photo in the bundle, or a file under `assets/`), else its first photo.
