---
# Leave the homepage title empty to use the site title
title:
date: 2024-04-24
type: landing

sections:
  - block: homepage_video
    id: section-hero
    content:
      kicker: S-H ROBOTICS LAB · NERCITA
      headline_first: Robotics for
      headline_second: the future of farming.
      text: Advancing strawberry harvesting, laser weeding and protected-crop robotics, from research to real-world applications.
      products_label: Explore products
      research_label: Research projects
      caption: HarvestFlex · Greenhouse deployment
      news_label: Latest news
      play_label: Play video
      pause_label: Pause video
    design:
      css_class: video-hero

  - block: collection
    content:
      title: Latest News
      subtitle:
      text:
      count: 5
      filters:
        author: ''
        category: ''
        exclude_featured: false
        publication_type: ''
        tag: ''
      offset: 0
      order: desc
      page_type: post
    design:
      view: card
      columns: '1'
  
  - block: markdown
    content:
      title:
      subtitle: ''
      text:
    design:
      columns: '1'
      background:
        image: 
          filename: coders.jpg
          filters:
            brightness: 1
          parallax: false
          position: center
          size: cover
          text_color_light: true
      spacing:
        padding: ['20px', '0', '20px', '0']
      css_class: fullscreen
  
  - block: markdown
    content:
      title:
      subtitle:
      text: |
        {{% cta cta_link="./people/" cta_text="Meet the team →" %}}
    design:
      columns: '1'
---
