---
title: Numbers
charts:
  - title: From a file
    data_file: large.json
  - title: From front matter
    data:
      - { label: Large, value: 1500000.5 }
      - { label: Larger, value: 12345678.9 }
      - { label: Whole, value: 2000000 }
  - title: Quarter steps
    type: line
    series: [A, B]
    data:
      - { label: X, values: [0.2, 0.5] }
      - { label: Y, values: [0.9, 1] }
  - title: Over its max
    type: line
    max: 50
    data:
      - { label: X, value: 100 }
      - { label: Y, value: 20 }
  - title: A label of zero
    data:
      - { label: 0, value: 7 }
      - { label: 1, value: 3 }
  - title: Thousands
    data:
      - { label: Text, value: '12,500' }
  - title: Years
    data_file: years.csv
    highlight: 2024
---
