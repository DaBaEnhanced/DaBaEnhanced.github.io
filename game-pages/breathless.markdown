---
layout: "game"
title: "Breathless"
permalink: "/breathless/"
order: 14
section: "port"
genre: "Amiga · First-person shooter"
accent: "#89d7f0"
description: "Take on all twenty levels of the 1996 shooter in the original 320 × 200 or at a higher resolution with modern controls."
image: "https://assets.waldtier.com/breatheless/banner.jpg"
ratio: "2172 / 724"
play: "/breatheless/play.html"
postmortem: "/_games/BREATHLESS_POSTMORTEM.html"
discussion: "https://github.com/DaBaEnhanced/DaBaEnhanced.github.io/discussions/categories/breathless"
shots:
  - /breatheless/shot1.jpg
  - /breatheless/shot2.jpg
  - /breatheless/shot3.jpg
  - /breatheless/shot4.jpg
  - /breatheless/shot5.jpg
  - /breatheless/shot6.jpg
  - /breatheless/shot7.jpg
---
A complete browser reconstruction of Breathless, Fields of Vision’s ambitious 1996 Amiga FPS, translated from the surviving original 68020 source into JavaScript and WebGPU. All 20 levels, enemies, weapons, effects, textures, music and game systems are preserved, while the old Amiga-specific plumbing falls away. The result is both a playable port and a fascinating look inside an engine built around a grid raycaster, per-column visibility lists, palette-based lighting, moving floors and ceilings, and a huge amount of clever compromise to make a texture-mapped shooter run on 14 MHz hardware.

The post-mortem goes into more detail about Breathless's pseudo-3d engine and its differences with respect to something like Doom or Wolf3D.

I updated the controls and added support for higher resolutions. You can still play in the original 320 × 200 glory.
