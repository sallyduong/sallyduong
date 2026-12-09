---
title: Private Capital Map
oneLiner: An interactive map of 1,850 storefronts within 10 miles of Union Square whose brands are owned or backed by private capital.
tags: [data product, claude code, geospatial, research]
order: 1
featured: true
cover: ../../assets/projects/neighborhood/cover.jpg
coverAlt: Dark map of New York City dotted with 1,850 colored pins, with filters for owner, investor type, stake and industry
---

An influx of private capital can completely change how a business operates, for better and for worse. Yet customers rarely notice, because the name on the door stays the same. I wanted to know which businesses in my neighborhood are funded by private capital.

The result is an interactive map of 61 brands and 1,850 locations within 10 miles of Union Square, each traced back to the private equity firms, private credit lenders, venture investors, family offices, or pension and sovereign wealth funds behind it.

## What I learned

One firm, Roark Capital, owns the brands behind 1,090 of those storefronts, from Dunkin' and Subway to Carvel. Most are franchises, so a local operator runs the shop while the fund owns the brand.

## What I built

- **Filters that answer real questions:** by owner, investor type, size of stake, franchised or company-run, and industry, with a CSV export.
- **A confidence level on every claim:** "Confirmed" when a firm's site, a filing or an official release says so, "Likely" when it comes from a credible news report. No claim rests on AI output alone.
- **Store-level links:** 1,725 of 1,850 pins link to that store's own page.

<figure class="embed">
  <iframe src="/maps/private-capital/index.html?v=3" title="Private Capital Map, interactive" loading="lazy"></iframe>
</figure>

## Built with AI, checked by me

I built this with Claude Code over two days and several rounds of feedback. I set the question, the scope, the investor categories, and the rule that every claim needs a source. Claude did the research legwork, geocoding, and code, and I reviewed every cut. Along the way we caught real mistakes:

- An open dataset's "Blink" feed was Blink EV chargers, not Blink Fitness gyms.
- Reformation looked investor-backed but is publicly traded, so it came off.
- CityMD came off when current reporting showed its New York clinics moving to Northwell Health.
- 297 pins linked to a dataset homepage instead of a source; 317 links were rebuilt to point at real store pages.

A spot check of 50 random pins found all 50 within 0.15 miles of their street address.

![Summary stats, the top 15 investors by number of locations, and how the map was built and checked](../../assets/projects/neighborhood/charts.jpg)
