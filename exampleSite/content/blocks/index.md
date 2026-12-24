---
title: Blocks
description: Content blocks, the parts a page can be built from, and the shortcodes.
blocks:
  - type: features
    heading: Why work with us
    columns: 3
    items:
      - icon: shield-check
        title: Lorem ipsum
        text: Dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
      - icon: rulers
        title: Dolor sit
        text: Ut enim ad minim veniam, quis nostrud exercitation ullamco.
        link: /services/structural-design/
      - icon: people
        title: Amet elit
        text: Duis aute irure dolor in reprehenderit in voluptate velit esse.
  - type: testimonials
    heading: What our clients say
    items:
      - quote: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
        name: Jane Placeholder
        role: Lorem Holdings
        rating: 5
      - quote: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.
        name: John Example
        role: Ipsum Partners
        rating: 4
      - quote: Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.
        name: Sam Sample
        role: Dolor Group
  - type: cta
    heading: Planning a project?
    text: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    buttons:
      - label: CONTACT US
        link: /contact/
      - label: OUR SERVICES
        link: /services/
        style: default
  - type: featured_pages
    heading: Our services
    pages:
      - /services/structural-design
      - /services/inspection
      - /services/consulting
  - id: brochure
    type: download
    file: brochure.pdf
    title: Company brochure
    text: Our services and recent projects, in one file.
  - type: text
    heading: And some text
    text: |
      A **text** block: a heading and Markdown, anywhere in the list. Blocks
      go in any order, on any page.
---

A page's `blocks` follow its text, in the order its front matter lists them. One with an `id` can go in the text instead, with the `block` shortcode, like the download below.

{{< block "brochure" >}}

## Shortcodes

A button: {{< button link="/contact/" >}}CONTACT US{{< /button >}} {{< button link="/services/" style="default" >}}OUR SERVICES{{< /button >}}

An icon in the text: {{< icon "telephone" >}} 555 0100, {{< icon "envelope" >}} <info@example.com>, or one that stands alone with a label for screen readers: {{< icon name="star-fill" label="Recommended" >}}

A file to download, from the page's bundle:

{{< download file="brochure.pdf" title="The same brochure" />}}
