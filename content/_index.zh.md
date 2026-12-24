---
title:
date: 2024-04-24
type: landing

sections:
  - block: homepage_video
    id: section-hero
    content:
      kicker: "S-H ROBOTICS LAB · 国家农业信息化工程技术研究中心"
      headline_first: 让机器人走进
      headline_second: 真实农业生产
      text: 面向农业生产实际需求，研发草莓采摘、激光除草和设施番茄作业机器人，推动前沿技术从实验室走向生产一线。
      products_label: 产品展示
      research_label: 研究项目
      caption: 柔采 HarvestFlex · 温室多机示范
      news_label: 最新动态
      play_label: 播放视频
      pause_label: 暂停视频
    design:
      css_class: video-hero zh

  - block: collection
    content:
      title: 最新动态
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
        {{% cta cta_link="./people/" cta_text="认识团队成员 →" %}}
    design:
      columns: '1'
---
