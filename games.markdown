---
layout: page
title: "Games"
permalink: /games/
description: "Play the Dominion of the Exalted demo, explore original games like Project Megapop and DEEPLINK, and revisit Amiga classics."
image: https://assets.waldtier.com/images/new_banner.jpg
redirect_from: /Games.html
---

{% include vault-hero.html heading="p" %}

<nav class="game-nav" aria-label="Game sections">
  <a href="#original-games">Original games</a>
  <a href="#browser-ports">Browser ports</a>
  <a href="#talk-about-the-games">Discussion</a>
  <button type="button" class="game-toggle-all" hidden>Expand all games</button>
</nav>

## Original games

{% include game-list.html section="original" %}

## Browser ports

{% include game-notice.html %}

{% include game-list.html section="port" %}

<details class="game-plans" markdown="1">
<summary>Other Amiga games I’d like to port</summary>

SWIV, Banshee, Alien Breed 3D 2, Lionheart, Legends of Valour, Hybris, Battle Squadron, Nitro, Utopia, Fightin’ Spirit, Super Hang On or Black Viper, and Lotus Turbo Challenge 2.

I’d particularly like to disassemble Battle Squadron to find out if there’s an actual ending.

</details>

{% include soundtrackPlayer.html %}
<script src="{{ '/assets/js/game-catalog.js' | relative_url }}" defer></script>

## Talk about the games

Share feedback, ask questions, suggest ideas, or vote in a poll in [GitHub Discussions](https://github.com/DaBaEnhanced/DaBaEnhanced.github.io/discussions). A GitHub account is needed to post.

{% if site.giscus.repo_id != empty and site.giscus.category_id != empty %}
### Comments on this page

<script src="https://giscus.app/client.js"
        data-repo="{{ site.giscus.repo }}"
        data-repo-id="{{ site.giscus.repo_id }}"
        data-category="{{ site.giscus.category }}"
        data-category-id="{{ site.giscus.category_id }}"
        data-mapping="pathname"
        data-strict="0"
        data-reactions-enabled="1"
        data-emit-metadata="0"
        data-input-position="bottom"
        data-theme="preferred_color_scheme"
        data-lang="en"
        crossorigin="anonymous"
        async>
</script>
{% endif %}

## The Waldtier Dispatch

New books, game releases and behind-the-scenes notes, about once a month. No spam.

<div class="ml-embedded" data-form="pxunda"></div>
