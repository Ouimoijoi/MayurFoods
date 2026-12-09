/* ==========================================================================
   MAYUR FOODS — menu page script
   Builds the category navigation and menu sections from js/menu-data.js.
   Edit the data file, not this one, to change dishes or prices.
   ========================================================================== */
(function () {
  'use strict';

  var data = window.MAYUR_MENU;
  var root = document.getElementById('menu-root');
  var navList = document.getElementById('cat-nav-list');
  if (!data || !root || !navList) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Small helper: build an element. Text is always set as text, never as HTML. */
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function priceNode(price) {
    if (price === null || price === undefined || price === '') {
      return el('span', 'm-price m-price--tbc', 'Price to come');
    }
    var text = typeof price === 'number'
      ? '$' + (Number.isInteger(price) ? price : price.toFixed(2))
      : String(price);
    return el('span', 'm-price', text);
  }

  function itemNode(item) {
    var li = el('li', 'm-item');
    var head = el('div', 'm-item__head');
    head.appendChild(el('h3', null, item.name));
    var rule = el('span', 'm-item__rule');
    rule.setAttribute('aria-hidden', 'true');
    head.appendChild(rule);
    head.appendChild(priceNode(item.price));
    li.appendChild(head);
    if (item.description) li.appendChild(el('p', null, item.description));

    var tags = [];
    if (item.sample !== false) tags.push(el('span', 'm-chip', 'Sample dish'));
    if (item.veg) tags.push(el('span', 'm-chip m-chip--veg', 'Vegetarian'));
    if (tags.length) {
      var row = el('div', 'm-item__tags');
      tags.forEach(function (t) { row.appendChild(t); });
      li.appendChild(row);
    }
    return li;
  }

  function sectionNode(cat) {
    var layout = cat.layout || 'a';
    var section = el('section', 'section m-cat m-cat--' + layout + ' tone-' + (cat.tone || 'ivory'));
    section.id = cat.id;
    section.setAttribute('aria-labelledby', cat.id + '-title');

    var wrap = el('div', 'wrap');
    var grid = el('div', 'grid m-cat__grid');

    /* Photo placeholder (swap the file in assets/images/ to replace it) */
    var media = el('div', 'm-cat__media');
    var fig = el('figure', 'photo');
    fig.setAttribute('data-reveal', 'photo');
    fig.setAttribute('data-tone', cat.photoTone || 'deep');
    fig.setAttribute('data-label', 'Photo to come: ' + cat.name);
    var img = document.createElement('img');
    img.src = cat.image;
    img.alt = cat.imageAlt || cat.name;
    img.loading = 'lazy';
    img.width = layout === 'c' ? 1600 : 900;
    img.height = layout === 'c' ? 700 : 1125;
    fig.appendChild(img);
    media.appendChild(fig);

    /* Heading block */
    var head = el('div', 'm-cat__head');
    var title = el('h2', 'm-cat__title', cat.name);
    title.id = cat.id + '-title';
    title.setAttribute('data-reveal', '');
    head.appendChild(title);
    if (cat.intro) head.appendChild(el('p', 'm-cat__intro', cat.intro));
    if (cat.link) {
      var p = el('p', 'm-cat__link');
      var a = el('a', 'link', cat.link.text);
      a.href = cat.link.href;
      p.appendChild(a);
      head.appendChild(p);
    }
    var anySample = cat.items.some(function (i) { return i.sample !== false; });
    if (anySample) {
      var note = el('p', 'm-cat__note');
      note.appendChild(el('span', 'tbc', 'Sample dishes. The final menu is not decided.'));
      head.appendChild(note);
    }

    /* Dishes */
    var list = el('ul', 'm-items');
    cat.items.forEach(function (item) { list.appendChild(itemNode(item)); });

    if (layout === 'c') {
      grid.appendChild(head);
      grid.appendChild(media);
      grid.appendChild(list);
    } else {
      var body = el('div', 'm-cat__body');
      body.appendChild(head);
      body.appendChild(list);
      grid.appendChild(media);
      grid.appendChild(body);
    }
    wrap.appendChild(grid);
    section.appendChild(wrap);
    return section;
  }

  /* Build the page */
  data.categories.forEach(function (cat) {
    var li = el('li');
    var a = el('a', null, cat.name);
    a.href = '#' + cat.id;
    li.appendChild(a);
    navList.appendChild(li);
    root.appendChild(sectionNode(cat));
  });

  /* Highlight the category being read, and keep its tab in view on narrow screens */
  var nav = document.querySelector('.cat-nav');
  var links = navList.querySelectorAll('a');

  function setActive(id) {
    links.forEach(function (link) {
      var on = link.getAttribute('href') === '#' + id;
      if (on) {
        link.setAttribute('aria-current', 'true');
        if (nav && nav.scrollWidth > nav.clientWidth) {
          var target = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
          nav.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? 'auto' : 'smooth' });
        }
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
    root.querySelectorAll('.m-cat').forEach(function (s) { spy.observe(s); });
  }
})();
