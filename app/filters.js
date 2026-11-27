// Search, filter and sort logic for the deal list. Pure functions over the
// deal array in data.js, so the list view and the counts stay in sync.

import { DEALS, discountPct, savedAmount } from './data.js';

export function makeState() {
  return {
    query: '',
    category: 'all',
    store: 'all',
    minDiscount: 0,
    sort: 'discount-desc',
  };
}

export function applyFilters(state) {
  const q = state.query.trim().toLowerCase();
  let list = DEALS.filter((deal) => {
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store !== 'all' && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = `${deal.name} ${deal.store} ${deal.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  list = sortDeals(list, state.sort);
  return list;
}

export function sortDeals(list, sort) {
  const copy = [...list];
  switch (sort) {
    case 'discount-desc':
      return copy.sort((a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a));
    case 'savings-desc':
      return copy.sort((a, b) => savedAmount(b) - savedAmount(a));
    case 'price-asc':
      return copy.sort((a, b) => a.sale - b.sale);
    case 'price-desc':
      return copy.sort((a, b) => b.sale - a.sale);
    case 'newlow-first':
      return copy.sort((a, b) => verdictRank(a) - verdictRank(b) || discountPct(b) - discountPct(a));
    default:
      return copy;
  }
}

function verdictRank(deal) {
  return { 'new-low': 0, strong: 1, solid: 2, routine: 3 }[deal.verdict] ?? 4;
}

export function countByVerdict(list) {
  const counts = { 'new-low': 0, strong: 0, solid: 0, routine: 0 };
  for (const deal of list) counts[deal.verdict] = (counts[deal.verdict] || 0) + 1;
  return counts;
}

export function averageDiscount(list) {
  if (!list.length) return 0;
  const total = list.reduce((sum, deal) => sum + discountPct(deal), 0);
  return Math.round((total / list.length) * 10) / 10;
}

export function totalSavings(list) {
  return Math.round(list.reduce((sum, deal) => sum + savedAmount(deal), 0));
}
