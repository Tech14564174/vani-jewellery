// ============ SHOP SETTINGS: change the number here ONLY ============
// Format: country code + 10 digits, no +, spaces or dashes (e.g. 919123456789)
const WHATSAPP_NUMBER = '917829292233';
const SHOP_PHONES = ['917829292233', '919886509291']; // shown in the contact section
const WHATSAPP_MESSAGE = 'Hello Vani Jewellers, I would like to know more about your jewellery.';
// =====================================================================

// ============ TAXES used for the live rate ============
// Import duty on gold and silver in India: 15% since 13 May 2026 (10% BCD + 5% AIDC).
// GST on gold and silver jewellery: 3% (making charges attract a separate 5% GST).
// If the government changes the duty, change the number here and the site updates itself.
const TAX_SETTINGS = {
  importDutyPercent: 15,
  gstPercent: 3
};
// ======================================================

// ============ TODAY'S SHOP RATES: the owner updates these each day ============
// Price per gram in rupees, enter the FINAL rate including all taxes (duty + 3% GST). Leave a value as 0 to hide it.
// "updated" is shown on the website, so change it together with the numbers.
const SHOP_RATES = {
  updated: '',     // for example: '8 Dec 2026'
  gold24: 0,       // 24K gold per gram
  gold22: 0,       // 22K gold per gram
  gold18: 0,       // 18K gold per gram
  silver: 0        // silver per gram
};
// ==============================================================================

// Collections and products. "n" is the photo number: images/product-N.jpg
// Edit titles and descriptions here; every collection page is built from this list.
const GROUPS = [
  {
    "slug": "pendants",
    "name": "Pendants & Dollars",
    "desc": "Lakshmi pendants, stone pendants, dollars and temple charms.",
    "products": [
      {
        "n": 1,
        "title": "Lakshmi Lotus Pendant",
        "tag": "92.5 Silver",
        "desc": "Goddess Lakshmi seated on a lotus, framed by a ring of white stones and finished with pearl and bead drops. A traditional design with a gold-tone finish."
      },
      {
        "n": 2,
        "title": "Lakshmi Peacock Pendant",
        "tag": "92.5 Silver",
        "desc": "Goddess Lakshmi flanked by two peacocks inside a stone-studded round frame, with pearl drops below. A timeless pendant for daily wear and festivals."
      },
      {
        "n": 4,
        "title": "Lakshmi Heart-Top Pendant",
        "tag": "92.5 Silver",
        "desc": "Lakshmi with peacocks under a sparkling heart-shaped top, with pearl and bead drops. A statement pendant for weddings and special occasions."
      },
      {
        "n": 9,
        "title": "Coloured Stone Pendants",
        "tag": "925 Silver",
        "desc": "Three round and oval pendants set with white stones around green and pink centre stones. Light, elegant and a popular gift."
      },
      {
        "n": 12,
        "title": "Stone Dollar Pendant",
        "tag": "92.5 Silver",
        "desc": "A graceful dollar with curved lines of white stones and a ruby-pink drop. Pairs easily with a simple chain."
      },
      {
        "n": 14,
        "title": "Shankh, Namam & Chakram Charms",
        "tag": "Temple Charms",
        "desc": "Devotional charms in the shapes of the chakram, namam and shankh, set with white and pink stones. Each has a small loop for hanging on a chain."
      }
    ]
  },
  {
    "slug": "earrings",
    "name": "Earrings & Studs",
    "desc": "Studs, jhumkas and everyday earrings.",
    "products": [
      {
        "n": 3,
        "title": "Namam Lakshmi Coin Earrings",
        "tag": "92.5 Silver",
        "desc": "Round coin-style earrings with a seated deity design and a stone-set namam on top, shown here in two pairs. Traditional and easy to wear daily."
      },
      {
        "n": 5,
        "title": "Changeable Stone Studs",
        "tag": "92.5 Silver",
        "desc": "Floral studs designed so you can change the stone. Shown in clear and pink-red: one stud, many looks."
      },
      {
        "n": 6,
        "title": "Pink Flower Studs",
        "tag": "925 Silver",
        "desc": "Flower-shaped studs with soft pink petals, polished silver petals and a sparkling stone centre. Light and pretty for everyday wear."
      },
      {
        "n": 7,
        "title": "Triangle & Square Studs",
        "tag": "925 Silver",
        "desc": "Simple bezel-set studs in triangle and square shapes with clear stones. Classy, minimal and made for everyday wear."
      },
      {
        "n": 15,
        "title": "Floral Jhumka Earrings",
        "tag": "92.5 Silver",
        "desc": "Small jhumkas with an open flower stud on top and rows of white stones around the dome. Gold-tone finish for festivals and daily wear."
      },
      {
        "n": 16,
        "title": "Oxidised Silver Jhumkas",
        "tag": "92.5 Silver",
        "desc": "Traditional oxidised jhumkas with a flower top and a detailed dome, also available in a pearl-drop style. Lightweight for any occasion."
      },
      {
        "n": 18,
        "title": "Lakshmi Jhumkas with Pearls",
        "tag": "92.5 Silver",
        "desc": "Temple-style jhumkas with Goddess Lakshmi on the dome and a row of hanging pearls. Gold-tone finish with traditional detailing."
      }
    ]
  },
  {
    "slug": "bracelets",
    "name": "Bracelets & Bangles",
    "desc": "Delicate bracelets and silver bangles.",
    "products": [
      {
        "n": 10,
        "title": "Clover Chain Bracelet",
        "tag": "925 Silver",
        "desc": "A fine chain bracelet with a small stone-set clover charm. Simple, elegant and a good gift."
      },
      {
        "n": 11,
        "title": "Butterfly Charm Bracelet",
        "tag": "92.5 Silver",
        "desc": "Blue butterflies alternate with small oxidised flowers on a delicate chain with a secure clasp. Playful and easy to style."
      },
      {
        "n": 22,
        "title": "Silver Bangles (Pair)",
        "tag": "Silver",
        "desc": "A pair of silver bangles with carved ends and detailed joints. A classic pair for festivals and gifting."
      }
    ]
  },
  {
    "slug": "necklaces",
    "name": "Necklaces & Beads",
    "desc": "Stone necklaces, pearl strands and polished beads.",
    "products": [
      {
        "n": 8,
        "title": "Green Stone & Pearl Necklace",
        "tag": "Stones & Pearls",
        "desc": "A leaf-and-scroll necklace with green stones and small pearls running along the chain to a floral centre piece. Gold-tone finish."
      },
      {
        "n": 13,
        "title": "Multi-Strand Pearl Necklace",
        "tag": "2.5mm Pearls",
        "desc": "Layered strands of fine 2.5 mm pearls that hang softly. Elegant for weddings, festivals or a simple saree look."
      },
      {
        "n": 17,
        "title": "Gold-Polished Silver Beads",
        "tag": "92.5 Silver",
        "desc": "Textured beads in several shapes with a long-lasting gold polish. Perfect for making or restyling your own jewellery."
      }
    ]
  },
  {
    "slug": "pooja",
    "name": "Pooja Items",
    "desc": "Silver idols and diyas for festivals and gifting.",
    "products": [
      {
        "n": 19,
        "title": "Silver Lakshmi Idol",
        "tag": "Silver",
        "desc": "Goddess Lakshmi seated on a lotus in polished silver. A lovely gift for housewarmings, festivals and pooja rooms."
      },
      {
        "n": 20,
        "title": "Silver Diya Pair",
        "tag": "Silver",
        "desc": "A pair of star-shaped silver diyas on stands. Ideal for daily pooja, Diwali and gifting."
      },
      {
        "n": 21,
        "title": "Silver Deity Idol",
        "tag": "Silver",
        "desc": "A seated deity idol in polished silver on a lotus base. Suited for pooja rooms and festival gifting."
      }
    ]
  }
];

function waLink(text) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
}
function photoSrc(n) {
  return (window.IMG_DATA && window.IMG_DATA[n]) || 'images/product-' + n + '.jpg';
}

// ============ SOCIAL LINKS: change them here ONLY ============
const SOCIAL_LINKS = {
  youtube: 'https://youtube.com/@vani.jewellers',
  instagram: 'https://www.instagram.com/vani.jewellers.ksa'
};

function socialHtml() {
  const yt = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>';
  const ig = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
  return '<a class="social-link" href="' + SOCIAL_LINKS.youtube + '" target="_blank" rel="noopener" aria-label="Vani Jewellers on YouTube">' + yt + '<span>YouTube</span></a>' +
         '<a class="social-link" href="' + SOCIAL_LINKS.instagram + '" target="_blank" rel="noopener" aria-label="Vani Jewellers on Instagram">' + ig + '<span>Instagram</span></a>';
}

// Adds the links to the footer of every page, and to the contact section on the home page
(function addSocial() {
  const footer = document.querySelector('.site-footer');
  if (footer && !footer.querySelector('.social')) {
    footer.insertAdjacentHTML('afterbegin', '<div class="social">' + socialHtml() + '</div>');
  }
  const phone = document.getElementById('phoneText');
  if (phone && phone.parentElement) {
    phone.parentElement.insertAdjacentHTML('afterend', '<p>Follow us:</p><div class="social social-left">' + socialHtml() + '</div>');
  }
})();
