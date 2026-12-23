---
title: Charts
description: Charts drawn from front-matter data.
charts:
  - id: sectors
    title: Projects by sector
    label_heading: Sector
    value_heading: Projects
    data:
      - { label: Bridges, value: 42 }
      - { label: Buildings, value: 35 }
      - { label: Rail, value: 18 }
      - { label: Water, value: 9 }
  - type: column
    title: Projects finished each year
    table: open
    label_heading: Year
    value_heading: Projects
    data:
      - { label: '2021', value: 14 }
      - { label: '2022', value: 19 }
      - { label: '2023', value: 17 }
      - { label: '2024', value: 24 }
      - { label: '2025', value: 28 }
  - type: split
    title: Staff by years of service
    unit: '%'
    label_heading: Years of service
    value_heading: Staff
    note: Lorem ipsum dolor sit amet, 2025.
    data:
      - { label: 10 years or more, value: 38 }
      - { label: 5 to 9 years, value: 27 }
      - { label: 2 to 4 years, value: 21 }
      - { label: Under 2 years, value: 14 }
  - type: split
    title: Staff by discipline
    table: none
    palette: categorical
    unit: '%'
    label_heading: Discipline
    value_heading: Staff
    data:
      - { label: Structural, value: 46 }
      - { label: Civil, value: 31 }
      - { label: Survey, value: 15 }
      - { label: Other, value: 8 }
---

Charts are drawn when the site is built, from numbers in the page's front matter: no images to redraw when the numbers change, and no JavaScript. Every value is printed, the numbers are in a table under each chart, and screen readers hear them all.

## In the text

A chart with an `id` can sit in the text with the `chart` shortcode. Lorem ipsum dolor sit amet, consectetur adipiscing elit:

{{< chart "sectors" >}}

Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The other charts on this page follow the text, two to a row: a column chart, and two splits, one in shades of the primary color (parts in an order) and one in the categorical palette (parts with none). The column chart shows its data table open, and the last chart has none.
