// Home page script. The WhatsApp number and collections live in data.js

// 1. Mobile navigation toggle
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// 2. Collection tiles (each links to its own page)
const groupTiles = document.getElementById('groupTiles');
GROUPS.forEach(g => {
  const tile = document.createElement('a');
  tile.className = 'tile';
  tile.href = g.slug + '.html';
  tile.innerHTML = '<img alt="' + g.name + '" loading="lazy"><div class="tile-body"><h3>' +
    g.name + '</h3><span>' + g.products.length + ' designs &rarr;</span></div>';
  tile.querySelector('img').src = photoSrc(g.products[0].n);
  groupTiles.appendChild(tile);
});

// 2b. WhatsApp button and phone text
document.getElementById('waBtn').href = waLink(WHATSAPP_MESSAGE);
document.getElementById('phoneText').innerHTML = SHOP_PHONES.map(n =>
  '<a href="tel:+' + n + '">+' + n.slice(0, n.length - 10) + ' ' + n.slice(-10, -5) + ' ' + n.slice(-5) + '</a>').join(' &middot; ');

// 4. Footer year
document.getElementById('year').textContent = new Date().getFullYear();
