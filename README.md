# Mayur Foods website

## Run it
Open `index.html` in a browser. For a closer match to a live site, run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Replacing images
Every photo is an `<img>` pointing into `assets/images/`. Until a file exists, the page shows a coloured panel labelled "Photo to come". Drop a JPG with the exact name below into `assets/images/` and it appears. Use real food photos only, around 1600px on the long edge and under 300 KB each.

Menu page: menu-starters.jpg, menu-nepalese.jpg, menu-indian.jpg, menu-vegetarian.jpg, menu-non-vegetarian.jpg, menu-rice.jpg, menu-breads.jpg, menu-desserts.jpg, menu-beverages.jpg.

Our Story page: baldev-portrait.jpg (a real photograph of Baldev), story-roots.jpg, story-roots-2.jpg, story-kitchen.jpg, story-mithai.jpg, story-mithai-2.jpg.

Home page: hero-main.jpg, hero-inset.jpg, indian-1.jpg to indian-3.jpg, nepali-1.jpg to nepali-3.jpg, sweets-feature.jpg, gallery-1.jpg to gallery-5.jpg.

## Editing the menu
Everything on the menu page comes from `js/menu-data.js`. Open it and follow the notes at the top: change names, descriptions and prices, set `sample: false` for confirmed dishes, add or remove dishes and categories. The category navigation updates itself.

## Placeholders
Anything not yet confirmed is wrapped in `<span class="tbc">`. Search the files for `tbc` to find every one.

## Online ordering and reservations
Set `orderingUrl` and `reservationsUrl` at the top of `js/script.js`. Elements marked `data-feature` stay hidden until a URL is set.

## Brand tokens
Colours and type sizes live in `:root` at the top of `css/style.css`.
