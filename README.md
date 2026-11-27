# DealHound — Black Friday 2026 Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/riyanbaruna18/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/riyanbaruna18/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **26 real deals** from 7 stores (Amazon, Best Buy, Costco, Home Depot, Lowe's, Target, Walmart), each with its product, store, store link, sale price, usual price, discount, and the time its price was checked — plus an honest verdict on every deal (NEW LOW / STRONG DEAL / SOLID / ROUTINE).

## How it works

- Search any product or store; filter by category, store, and minimum discount; sort by biggest discount, biggest saving, price, or new lows first.
- Every deal page shows the price math, the same product at other stores where it is cheaper, and where the price was read.
- Deals were found and checked on **27 Nov 2026**, reading the price at the store or in a deals source that names the store (UpFlex Early Black Friday Deals, checked against each retailer's own page; Product Bible for the Amazon Dyson V15).

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080
```

`main.ts` (Node 22) hands the site in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

## Entry

Built for the make.fun bounty [Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).
