---
title: Files
blocks:
  - { type: download, file: https://example.com/report.pdf, title: Elsewhere }
  - type: tagline
    text: Phone links
    buttons:
      - { label: Call, link: 'tel:5550101' }
  - type: cards
    cards:
      - { title: Call, text: A card., link: 'tel:5550102' }
---

- [Page with a query](/numbers/?q=a#b)
- [Bundle file](notes.txt)
- [Bundle file, dotted](./notes.txt#end)
- [Static file](/images/static.svg)
- [Call](tel:5550100)

![Bundle "image" & more](photo.svg 'A title')

![Bundle image with a space](<site plan.svg>)

![Static image](/images/static.svg)

![Assets image](images/asset.svg)

{{< download file="notes.txt" title="Here" />}}

[Odd name](/images/50%25%20C%23.svg)
