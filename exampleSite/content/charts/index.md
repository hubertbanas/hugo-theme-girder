---
title: Charts
description: Charts drawn from data in front matter or a CSV file.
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
    highlight: '2025'
    table: open
    label_heading: Year
    value_heading: Projects
    data:
      - { label: '2021', value: 14 }
      - { label: '2022', value: 19 }
      - { label: '2023', value: 17 }
      - { label: '2024', value: 24 }
      - { label: '2025', value: 28 }
  - type: line
    title: Average project length, in months
    decimals: 1
    label_heading: Year
    value_heading: Months
    data:
      - { label: '2021', value: 14.2 }
      - { label: '2022', value: 12.8 }
      - { label: '2023', value: 13.5 }
      - { label: '2024', value: 11.9 }
      - { label: '2025', value: 10.6 }
  - type: line
    title: Revenue by region
    data_file: revenue.csv
    prefix: '$'
    palette: categorical
    label_heading: Year
    note: From `revenue.csv`, beside this page.
  - type: stacked
    title: Staff by discipline
    data_file: staff.csv
    palette: categorical
    label_heading: Year
    note: From `staff.csv`, beside this page.
  - type: stacked
    title: Staff by discipline, as shares
    percent: true
    unit: '%'
    palette: categorical
    series: [Structural, Civil, Survey]
    label_heading: Year
    data:
      - { label: '2021', values: [53, 32, 15] }
      - { label: '2025', values: [51, 33, 16] }
  - type: pie
    title: Revenue by service
    palette: categorical
    unit: '%'
    label_heading: Service
    value_heading: Revenue
    data:
      - { label: Structural design, value: 41 }
      - { label: Project management, value: 27 }
      - { label: Inspection, value: 19 }
      - { label: Consulting, value: 13 }
  - type: donut
    title: Staff by qualification
    unit: '%'
    center: '79%'
    center_label: with a degree
    label_heading: Qualification
    value_heading: Staff
    data:
      - { label: Master's degree, value: 34 }
      - { label: Bachelor's degree, value: 45 }
      - { label: Other, value: 21 }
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
    palette: categorical
    table: none
    unit: '%'
    data:
      - { label: Structural, value: 46 }
      - { label: Civil, value: 31 }
      - { label: Survey, value: 15 }
      - { label: Other, value: 8 }
---

Charts are drawn when the site is built, from numbers in the page's front matter or in a CSV, JSON or YAML file beside it: no images to redraw when the numbers change, and no JavaScript. Every value is printed, the numbers can be in a table under each chart, and screen readers hear them all.

## In the text

A chart with an `id` can sit in the text with the `chart` shortcode. Lorem ipsum dolor sit amet, consectetur adipiscing elit:

{{< chart "sectors" >}}

## The others

Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The other charts on this page follow the text, two to a row:

- A column chart with one year highlighted, its data table open
- Two line charts: one series with a value at each point, and three series from a CSV file, with a scale and dollar amounts
- Two stacked charts: bars as long as their totals (from a CSV file), and bars as shares
- A pie in the categorical palette, and a donut in shades of the primary color with a figure in its middle
- Two splits: one in shades of the primary color (parts in an order), one in the categorical palette (parts with none) and without a data table
