---
title: News
description: Lorem ipsum news from the company.
layout: blog
# Three posts to a page, a feed for the blog, and a sidebar here and on
# every post.
pager_size: 3
outputs: [html, rss]
sidebar_blocks: &sidebar
  - type: search
  - type: recent_posts
  - type: terms
cascade:
  layout: post
  reading_time: true
  sidebar_blocks: *sidebar
---

Lorem ipsum dolor sit amet, consectetur adipiscing elit. The latest from the office and from our sites.
