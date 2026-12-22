---
layout: "game"
title: "Saint Dragon"
permalink: "/saint-dragon/"
order: 12
section: "port"
genre: "Amiga · Side-scrolling shooter"
accent: "#f7b377"
description: "Fly a mechanical dragon through one of my favourite Amiga shooters. See how the port took shape from two disk images without the original source code."
image: "https://assets.waldtier.com/images/sd_banner.jpg"
ratio: "2170 / 725"
play: "/saintdragon/engine/full.html"
postmortem: "/_games/SD_POSTMORTEM.html"
discussion: "https://github.com/DaBaEnhanced/DaBaEnhanced.github.io/discussions/categories/saint-dragon"
shots:
  - /images/SD/13.jpg
  - /images/SD/8.jpg
  - /images/SD/9.jpg
  - /images/SD/10.jpg
  - /images/SD/11.jpg
  - /images/SD/12.jpg
---
This is an old side-scrolling shoot-'em-up that I loved on the Amiga. It is a much harder port than Hired Guns because the only source material is an original IPF disk image and a cracked ADF image, with no source code or usable assets.

The project involved decoding the disk, disassembling the 68000 executable, and reconstructing the game's sprites, backgrounds, palettes, sound effects, music, enemy behaviour, and stage logic. A partial Amiga emulator helped verify the discoveries, but the final game is a native JavaScript implementation rather than an emulator.

The post-mortem goes into the fascinating technical details of that process.
