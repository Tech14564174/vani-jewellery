// Builds a collection page from GROUPS (see data.js)
const LINKS = window.LINKS || {
  home: 'index.html',
  collections: 'index.html#collections',
  col: slug => slug + '.html'
};

function renderCollection(slug, root) {
  const g = GROUPS.find(x => x.slug === slug);
  if (!g) { root.innerHTML = '<p>Collection not found.</p>'; return; }
  document.title = g.name + ' | Vani Jewellers';

  const cards = g.products.map((p, i) => {
    const msg = 'Hello Vani Jewellers, I would like to know the price of: ' + p.title + ' (' + g.name + ', design ' + p.n + ').';
    return '<article class="product">' +
      '<button class="product-img" type="button" data-i="' + i + '" aria-label="View ' + p.title + ' full size">' +
      '<img src="' + photoSrc(p.n) + '" alt="' + p.title + '" loading="lazy"></button>' +
      '<div class="product-body"><span class="tag">' + p.tag + '</span><h3>' + p.title + '</h3><p>' + p.desc + '</p>' +
      '<a class="btn btn-wa" href="' + waLink(msg) + '" target="_blank" rel="noopener">DM on WhatsApp for price</a></div></article>';
  }).join('');

  const others = GROUPS.filter(x => x.slug !== slug).map(x =>
    '<a class="chip" href="' + LINKS.col(x.slug) + '">' + x.name + '</a>').join('');

  root.innerHTML =
    '<nav class="crumbs" aria-label="Breadcrumb"><a href="' + LINKS.home + '">Home</a> / <a href="' + LINKS.collections + '">Collections</a> / <span>' + g.name + '</span></nav>' +
    '<h1 class="col-title">' + g.name + '</h1><p class="sub">' + g.desc + ' ' + g.products.length + ' designs. Tap a photo to enlarge, or DM us on WhatsApp for the price.</p>' +
    '<div class="products">' + cards + '</div>' +
    '<h2 class="more-title">Explore other collections</h2><div class="chips">' + others + '</div>';

  initLightbox(root, g);
}

// ----- lightbox -----
function initLightbox(root, g) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const cap = document.getElementById('lbCap');
  let cur = 0;
  const show = i => {
    cur = (i + g.products.length) % g.products.length;
    const p = g.products[cur];
    img.src = photoSrc(p.n); img.alt = p.title; cap.textContent = p.title;
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  root.querySelectorAll('.product-img').forEach(b =>
    b.addEventListener('click', () => { lb.hidden = false; document.body.style.overflow = 'hidden'; show(+b.dataset.i); }));
  lb.onclick = e => { if (e.target === lb) close(); };
  document.getElementById('lbClose').onclick = close;
  document.getElementById('lbPrev').onclick = () => show(cur - 1);
  document.getElementById('lbNext').onclick = () => show(cur + 1);
  document.onkeydown = e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  };
}

// ----- mobile nav + footer year -----
function initChrome() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
}

// Collection pages (pendants.html etc.) set <body data-collection="slug">
if (document.body.dataset.collection) {
  initChrome();
  renderCollection(document.body.dataset.collection, document.getElementById('collectionRoot'));
}
