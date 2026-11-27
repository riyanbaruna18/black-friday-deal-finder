// Boot and routing for DealHound. Hash routes: #/ is the deal list,
// #/deal/<id> is one deal's detail page. The toolbar (search, category,
// store, minimum discount, sort) re-renders the list live.

import { CATEGORIES, DEALS, storeList } from './data.js';
import { applyFilters, makeState } from './filters.js';
import { findDeal, renderDetail, renderList, renderStats } from './render.js';

const state = makeState();
const listEl = document.getElementById('deal-list');
const detailEl = document.getElementById('deal-detail');
const countEl = document.getElementById('result-count');
const statsEl = document.getElementById('stats-bar');
const searchInput = document.getElementById('search');
const categoryRow = document.getElementById('categories');
const storeSelect = document.getElementById('store-filter');
const discountSelect = document.getElementById('discount-filter');
const sortSelect = document.getElementById('sort');

function buildToolbar() {
  categoryRow.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="chip${c.id === state.category ? ' active' : ''}" data-cat="${c.id}">${c.label}</button>`,
  ).join('');
  storeSelect.innerHTML =
    `<option value="all">All stores</option>` +
    storeList().map((s) => `<option value="${s}">${s}</option>`).join('');
}

function render() {
  const list = applyFilters(state);
  renderList(listEl, list);
  renderStats(statsEl, list, DEALS.length);
  countEl.textContent = `${list.length} of ${DEALS.length} deals`;
  categoryRow.querySelectorAll('.chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.cat === state.category);
  });
}

function route() {
  const hash = location.hash || '#/';
  // List views may carry filter state: #/?cat=tv&min=50&store=Target&q=dyson&sort=price-asc
  const listMatch = hash.match(/^#\/\?(.*)$/);
  if (listMatch) {
    const params = new URLSearchParams(listMatch[1]);
    if (params.get('cat')) state.category = params.get('cat');
    if (params.get('store')) state.store = params.get('store');
    if (params.get('min')) state.minDiscount = Number(params.get('min'));
    if (params.get('q')) { state.query = params.get('q'); searchInput.value = state.query; }
    if (params.get('sort')) { state.sort = params.get('sort'); sortSelect.value = state.sort; }
    if (params.get('store')) storeSelect.value = state.store;
    if (params.get('min')) discountSelect.value = String(state.minDiscount);
  }
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = findDeal(match[1]);
    if (deal) {
      listEl.hidden = true;
      detailEl.hidden = false;
      renderDetail(detailEl, deal);
      renderStats(statsEl, DEALS, DEALS.length);
      document.getElementById('toolbar').hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  detailEl.hidden = true;
  listEl.hidden = false;
  document.getElementById('toolbar').hidden = false;
  render();
}

searchInput.addEventListener('input', () => {
  state.query = searchInput.value;
  render();
});
categoryRow.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.category = chip.dataset.cat;
  render();
});
storeSelect.addEventListener('change', () => {
  state.store = storeSelect.value;
  render();
});
discountSelect.addEventListener('change', () => {
  state.minDiscount = Number(discountSelect.value);
  render();
});
sortSelect.addEventListener('change', () => {
  state.sort = sortSelect.value;
  render();
});
window.addEventListener('hashchange', route);

buildToolbar();
route();
