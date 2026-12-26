---
title: Pictures
image: image.svg
logo_image: logo-image.svg
figures:
  - { src: figure.svg, alt: A figure }
blocks:
  - type: cards
    featured: { heading: Featured, image: featured.svg }
    cards:
      - { title: Card, text: A card., link: /files/, image: card.svg }
      - { title: Unlinked card, text: No link., image: card.svg }
  - type: text
    text: 'Call us {{< icon "telephone" >}} now.'
  - type: logos
    logos:
      - { name: A logo, image: logo.svg, width: 40, height: 30 }
---

Every picture here is in the page's bundle.
