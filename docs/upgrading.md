# Upgrading

What to change in a site when it moves to a newer Girder. The [changelog](../CHANGELOG.md) has everything that changed in each release; this page has the steps for what a site must act on.

## The home page's old keys

Deprecated in 0.15, and gone in 1.0: `tagline`, `buttons`, `featured`, `cards`, `banner` and `logos` at the top level of the home page's front matter. The same parts are [blocks](blocks.md), which can go in any order and beside the other blocks. The build warns while a home page still has an old key. A home page with `blocks` already ignores the old keys.

Move each one under `blocks`, in the order they were drawn:

```yaml
# Before
tagline: We build things.
buttons:
  - { label: CONTACT US, link: /contact/ }
featured:
  heading: Our lab
  image: images/lab.jpg
cards:
  - { title: Design, text: What we draw., link: /design/ }
banner: Since 1994.
logos:
  - { name: A client, image: images/client.png }
```

```yaml
# After
blocks:
  - type: tagline
    text: We build things.
    buttons:
      - { label: CONTACT US, link: /contact/ }
  - type: cards
    featured:
      heading: Our lab
      image: images/lab.jpg
    cards:
      - { title: Design, text: What we draw., link: /design/ }
  - type: banner
    text: Since 1994.
  - type: logos
    logos:
      - { name: A client, image: images/client.png }
```

`tagline` and `banner` become `text`; the rest keep their names. `slides` stays where it is. A home page with these four parts, in this order, looks the same after the move.
