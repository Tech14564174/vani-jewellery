// Live gold and silver rates (international market price converted to INR)
// Sources: gold-api.com (metal prices in USD per troy ounce) and open.er-api.com (USD to INR)
const GOLD_URL = 'https://api.gold-api.com/price/XAU';
const SILVER_URL = 'https://api.gold-api.com/price/XAG';
const FX_URL = 'https://open.er-api.com/v6/latest/USD';
const GRAMS_PER_OUNCE = 31.1034768;
const REFRESH_MS = 60 * 1000;      // refresh the metal prices every minute
const FX_REFRESH_MS = 60 * 60 * 1000; // the exchange rate only changes daily, so refresh hourly

const inrFmt = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
let usdInr = null, fxFetchedAt = 0, lastGood = null;
const previous = {};

async function getJson(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

function show(id, baseGram, perLabel, perMultiplier) {
  // baseGram = international price per gram in INR
  const withDuty = baseGram * (1 + TAX_SETTINGS.importDutyPercent / 100);
  const finalGram = withDuty * (1 + TAX_SETTINGS.gstPercent / 100); // includes import duty and GST
  const el = document.getElementById(id);
  let arrow = '';
  if (previous[id] !== undefined && Math.abs(finalGram - previous[id]) > 0.005) {
    arrow = finalGram > previous[id] ? ' <span class="up">&#9650;</span>' : ' <span class="down">&#9660;</span>';
  }
  previous[id] = finalGram;
  el.innerHTML = inrFmt.format(finalGram) + arrow;
  document.getElementById(id + 'b').textContent = inrFmt.format(finalGram * perMultiplier) + ' ' + perLabel + ' (all taxes included)';
}

async function updateRates() {
  const status = document.getElementById('rateStatus');
  try {
    if (!usdInr || Date.now() - fxFetchedAt > FX_REFRESH_MS) {
      const fx = await getJson(FX_URL);
      usdInr = fx.rates.INR;
      fxFetchedAt = Date.now();
    }
    const [gold, silver] = await Promise.all([getJson(GOLD_URL), getJson(SILVER_URL)]);
    const goldGram = gold.price * usdInr / GRAMS_PER_OUNCE;     // 24K (pure) gold per gram
    const silverGram = silver.price * usdInr / GRAMS_PER_OUNCE; // fine silver per gram

    show('g24', goldGram, 'per 10 g', 10);
    show('g22', goldGram * 22 / 24, 'per 10 g', 10);
    show('g18', goldGram * 18 / 24, 'per 10 g', 10);
    show('s999', silverGram, 'per kg', 1000);

    lastGood = new Date();
    status.innerHTML = '<span class="dot live"></span> Live &middot; checked at ' +
      lastGood.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST &middot; refreshes every minute';
  } catch (err) {
    status.innerHTML = '<span class="dot"></span> ' + (lastGood
      ? 'Could not refresh just now. Showing the rate from ' + lastGood.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST.'
      : 'Live rates could not be loaded. Please check your internet connection or message us for today\'s rate.');
  }
}

// Shop rates set by the owner in data.js (SHOP_RATES)
function renderShopRates() {
  const s = SHOP_RATES;
  const items = [['sg24', s.gold24, 10, 'per 10 g'], ['sg22', s.gold22, 10, 'per 10 g'], ['sg18', s.gold18, 10, 'per 10 g'], ['ssv', s.silver, 1000, 'per kg']];
  const any = items.some(i => i[1] > 0);
  document.getElementById('shopRates').hidden = !any;
  if (!any) return;
  document.getElementById('shopDate').textContent = '(inclusive of all taxes' + (s.updated ? ', updated ' + s.updated : '') + ')';
  items.forEach(([id, perGram, mult, label]) => {
    const card = document.getElementById(id).closest('.rate-card');
    card.hidden = !(perGram > 0);
    if (perGram > 0) {
      document.getElementById(id).textContent = inrFmt.format(perGram);
      document.getElementById(id + 'b').textContent = inrFmt.format(perGram * mult) + ' ' + label + ' (all taxes included)';
    }
  });
}
renderShopRates();

document.getElementById('rateAsk').href = waLink("Hello Vani Jewellers, what is today's gold and silver rate?");
document.getElementById('rateRefresh').addEventListener('click', updateRates);
updateRates();
setInterval(() => { if (!document.hidden) updateRates(); }, REFRESH_MS);

// Labels that depend on the tax settings in data.js
document.getElementById('liveHead').textContent = 'Live rate in India (inclusive of all taxes)';
document.getElementById('rateNote').textContent = 'These rates include ' + TAX_SETTINGS.importDutyPercent + '% import duty and ' + TAX_SETTINGS.gstPercent + '% GST, so the per gram price is the final metal price. ' +
  'How it is calculated: international price x US dollar to rupee rate x (1 + ' + TAX_SETTINGS.importDutyPercent + '% import duty) x (1 + ' + TAX_SETTINGS.gstPercent + '% GST). ' +
  'Making charges on jewellery are extra and attract a separate 5% GST. ' +
  'This is a calculated estimate: the actual price at a shop can differ slightly with the local rate, so message us on WhatsApp to confirm. ' +
  'Live data: gold-api.com and exchangerate-api.com.';
