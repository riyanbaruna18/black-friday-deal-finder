// DOM rendering for the deal list and the deal detail page. All markup is
// built from the deal data, so what the screenshots show is what the code
// renders — no hard-coded deal rows in index.html.

import { DEALS, VERDICTS, categoryLabel, discountPct, savedAmount } from './data.js';

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

export function verdictBadge(deal) {
  const v = VERDICTS[deal.verdict];
  return `<span class="verdict verdict-${deal.verdict}" title="${escapeHtml(v.hint)}">${v.label}</span>`;
}

export function escapeHtml(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  return `
  <article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="cat">${escapeHtml(categoryLabel(deal.category))}</span>
    </div>
    <h3 class="card-name"><a href="#/deal/${deal.id}">${escapeHtml(deal.name)}</a></h3>
    <div class="card-price">
      <span class="sale">${money(deal.sale)}</span>
      <span class="usual">${money(deal.usual)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <p class="card-save">You save ${money(saved)}</p>
    <div class="card-verdict">${verdictBadge(deal)}<span class="verdict-note">${escapeHtml(deal.verdictNote)}</span></div>
    <div class="card-foot">
      <span class="checked">Checked ${escapeHtml(deal.checked)}</span>
      <a class="deal-link" href="${deal.url}" target="_blank" rel="noopener sponsored">View at ${escapeHtml(deal.store)} ↗</a>
    </div>
  </article>`;
}

export function renderList(container, list) {
  if (!list.length) {
    container.innerHTML = `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
    return;
  }
  container.innerHTML = list.map(dealCard).join('');
}

export function findDeal(id) {
  return DEALS.find((d) => d.id === id) || null;
}

export function renderDetail(container, deal) {
  const pct = discountPct(deal);
  const saved = savedAmount(deal);
  const compareRow = deal.compare
    ? `<tr><th scope="row">${escapeHtml(deal.compare.store)}</th><td>${money(deal.compare.price)}</td><td>${escapeHtml(deal.compare.note)}</td></tr>`
    : '';
  container.innerHTML = `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <div class="card-top">
      <span class="store">${escapeHtml(deal.store)}</span>
      <span class="cat">${escapeHtml(categoryLabel(deal.category))}</span>
      ${verdictBadge(deal)}
    </div>
    <h2>${escapeHtml(deal.name)}</h2>
    <div class="detail-price">
      <div><span class="label">Sale price</span><span class="sale big">${money(deal.sale)}</span></div>
      <div><span class="label">Usual price</span><span class="usual big">${money(deal.usual)}</span></div>
      <div><span class="label">Discount</span><span class="off big">−${pct}%</span></div>
      <div><span class="label">You save</span><span class="save big">${money(saved)}</span></div>
    </div>
    <h3>Is it really a deal?</h3>
    <p>${escapeHtml(deal.verdictNote)}</p>
    <h3>Same product elsewhere</h3>
    <table class="compare">
      <thead><tr><th scope="col">Store</th><th scope="col">Price</th><th scope="col">Note</th></tr></thead>
      <tbody>
        <tr><th scope="row">${escapeHtml(deal.store)} (this deal)</th><td>${money(deal.sale)}</td><td>Checked ${escapeHtml(deal.checked)}</td></tr>
        ${compareRow}
      </tbody>
    </table>
    <h3>Where the price was read</h3>
    <p class="source">${escapeHtml(deal.source)}</p>
    <p class="checked-line">Checked ${escapeHtml(deal.checked)}. Prices change fast during Black Friday — the price at the store’s checkout is final.</p>
    <p><a class="deal-link big" href="${deal.url}" target="_blank" rel="noopener sponsored">View this deal at ${escapeHtml(deal.store)} ↗</a></p>
  </article>`;
}

export function renderStats(el, list, total) {
  let best = 0;
  let top = null;
  for (const deal of list) {
    const pct = discountPct(deal);
    if (pct > best) { best = pct; top = deal; }
  }
  const bestLabel = best ? `−${best}%` : '—';
  let shortName = '—';
  if (top) {
    const base = top.name.split(' — ')[0];
    shortName = base.length > 26 ? base.slice(0, 26).replace(/ [^ ]*$/, '') : base;
  }
  const topLabel = top ? `${shortName}, ${money(top.sale)}` : '—';
  el.innerHTML = `
    <span><strong>${total}</strong> deals checked</span>
    <span><strong>${list.length}</strong> showing</span>
    <span>Best cut <strong>${bestLabel}</strong></span>
    <span>Top pick: <strong>${escapeHtml(topLabel)}</strong></span>`;
}
