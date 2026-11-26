// Page views. Each view returns HTML for one hash route. Every figure shown
// comes from data.js and is labelled with its source and year.

import { AGE_GROUPS, COUNTRY, GDP_GROWTH, INFLATION, KPIS, POVERTY, PROVINCES, RELEASES, SECTORS, TRADE, UNEMPLOYMENT } from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';
import { density, escapeHtml, fmtInt } from './format.js';

function kpiCards() {
  return '<section class="kpis" aria-label="Key indicators">' + KPIS.map((k) =>
    '<article class="kpi"><p class="kpi-label">' + k.label + '</p>' +
    '<p class="kpi-value">' + k.value + '</p>' +
    '<p class="kpi-detail">' + k.detail + '</p>' +
    '<p class="kpi-source">Source: ' + k.source + '</p></article>'
  ).join('') + '</section>';
}

function sourceLine(text) {
  return '<p class="source">Source: ' + text + '</p>';
}

export function overviewView() {
  const topProvinces = PROVINCES.slice().sort((a, b) => b.pop - a.pop).slice(0, 8).map((p) => ({
    label: p.name, value: p.pop, display: p.pop.toFixed(2) + 'm',
  }));
  return '' +
    '<section class="hero"><h1>' + COUNTRY.tagline + '</h1>' +
    '<p>Population, economy, work and wellbeing for Indonesia — the figures a visitor ' +
    'needs, each with its source and year, on one site that works offline.</p>' +
    '<p class="hero-meta">' + COUNTRY.updated + '</p></section>' +
    kpiCards() +
    '<section class="grid-two">' +
    '<article class="card"><h2>GDP growth, 2015–2024</h2>' +
    barChart(GDP_GROWTH, { label: 'Real GDP growth by year' }) +
    '<p>Growth stayed near 5% a year, except for the 2020 contraction of 2.07%.</p>' +
    sourceLine('BPS — Statistics Indonesia, annual GDP releases') + '</article>' +
    '<article class="card"><h2>Most populous provinces, 2024</h2>' +
    hbarChart(topProvinces, { label: 'Population of the eight largest provinces' }) +
    '<p>Three provinces on Java hold more than 130 million people — nearly half the country.</p>' +
    sourceLine('BPS, mid-year population estimates 2024') + '</article>' +
    '</section>' +
    '<section class="card"><h2>Latest releases</h2><ul class="releases">' +
    RELEASES.map((r) => '<li><span class="release-date">' + r.date + '</span><strong>' + r.title + '</strong><span>' + r.detail + '</span></li>').join('') +
    '</ul>' + sourceLine('BPS release calendar') + '</section>';
}

export function populationView() {
  const ageRows = AGE_GROUPS.map((a) => ({ label: a.group, value: a.share, display: a.share.toFixed(1) + '%' }));
  const sorted = PROVINCES.slice().sort((a, b) => b.pop - a.pop);
  return '' +
    '<section class="page-head"><h1>Population</h1>' +
    '<p>283.5 million people at the 2024 mid-year estimate (BPS), spread over 38 provinces ' +
    'and more than 17,000 islands. Java is home to about 55% of them.</p></section>' +
    '<section class="grid-two">' +
    '<article class="card"><h2>Age structure, 2024</h2>' +
    hbarChart(ageRows, { label: 'Share of population by age group' }) +
    '<p>One in four Indonesians is under 15; about 69% are of working age (15–64).</p>' +
    sourceLine('BPS, population estimates 2024') + '</article>' +
    '<article class="card"><h2>Population by province</h2>' +
    '<p>West Java is the largest province at 50.35 million; North Kalimantan the smallest at 0.74 million. ' +
    'Use the Regions page to search and sort all 38 provinces.</p>' +
    '<table class="mini-table"><thead><tr><th>Province</th><th>People</th><th>Capital</th></tr></thead><tbody>' +
    sorted.slice(0, 10).map((p) => '<tr><td>' + p.name + '</td><td>' + p.pop.toFixed(2) + ' million</td><td>' + p.capital + '</td></tr>').join('') +
    '</tbody></table>' + sourceLine('BPS, mid-year estimates 2024') + '</article>' +
    '</section>';
}

export function economyView(tab) {
  const active = tab === 'inflation' || tab === 'sectors' ? tab : 'growth';
  let body = '';
  if (active === 'growth') {
    body = '<h2>GDP growth, 2015–2024</h2>' + barChart(GDP_GROWTH, { label: 'Real GDP growth by year' }) +
      '<p>Nominal GDP reached Rp 22,139 trillion in 2024. GDP per person was about Rp 78.6 million.</p>' +
      sourceLine('BPS, annual GDP releases');
  } else if (active === 'inflation') {
    body = '<h2>Inflation, 2015–2024</h2>' + barChart(INFLATION, { label: 'Consumer price inflation by year' }) +
      '<p>Inflation peaked at 5.51% in 2022, then eased to 1.57% in December 2024 — inside the 1.5–3.5% target band.</p>' +
      sourceLine('BPS, consumer price index releases');
  } else {
    const rows = SECTORS.map((s) => ({ label: s.name, value: s.share, display: s.share.toFixed(1) + '%' }));
    body = '<h2>What the economy makes, 2024</h2>' + hbarChart(rows, { label: 'Share of GDP by sector' }) +
      '<p>Manufacturing is the largest sector at 18.9% of GDP, ahead of trade at 12.9% and agriculture at 12.5%.</p>' +
      sourceLine('BPS, GDP by industry 2024');
  }
  return '' +
    '<section class="page-head"><h1>Economy</h1>' +
    '<p>Growth, prices, trade and the shape of the economy — the numbers businesses and ' +
    'policymakers check first.</p></section>' +
    '<section class="card"><div class="tabs" role="tablist">' +
    '<a class="tab' + (active === 'growth' ? ' active' : '') + '" href="#/economy/growth">Growth</a>' +
    '<a class="tab' + (active === 'inflation' ? ' active' : '') + '" href="#/economy/inflation">Inflation</a>' +
    '<a class="tab' + (active === 'sectors' ? ' active' : '') + '" href="#/economy/sectors">Sectors</a>' +
    '</div>' + body + '</section>' +
    '<section class="grid-two">' +
    '<article class="card"><h2>Trade, 2024</h2>' +
    '<dl class="facts"><dt>Exports</dt><dd>US$ ' + TRADE.exports.toFixed(2) + ' billion</dd>' +
    '<dt>Imports</dt><dd>US$ ' + TRADE.imports.toFixed(2) + ' billion</dd>' +
    '<dt>Trade surplus</dt><dd>US$ ' + TRADE.surplus.toFixed(2) + ' billion</dd></dl>' +
    sourceLine(TRADE.note) + '</article>' +
    '<article class="card"><h2>Reading the numbers</h2>' +
    '<p><strong>Real growth</strong> strips out price changes, so 5.03% means the economy produced ' +
    '5.03% more than in 2023. <strong>Inflation</strong> is the yearly change in consumer prices. ' +
    'A <strong>trade surplus</strong> means exports earned more than imports cost.</p>' +
    sourceLine('Definitions follow BPS publications') + '</article>' +
    '</section>';
}

export function peopleView() {
  return '' +
    '<section class="page-head"><h1>People</h1>' +
    '<p>Health, education, work and poverty — how living standards are changing.</p></section>' +
    '<section class="grid-two">' +
    '<article class="card"><h2>Poverty rate, 2019–2024</h2>' +
    lineChart(POVERTY, { label: 'Poverty rate by year' }) +
    '<p>Poverty fell from 10.14% in March 2021 to 9.03% in March 2024, and to 8.57% by September 2024.</p>' +
    sourceLine('BPS, poverty profiles (March each year)') + '</article>' +
    '<article class="card"><h2>Unemployment, 2019–2024</h2>' +
    lineChart(UNEMPLOYMENT, { label: 'Open unemployment rate by year' }) +
    '<p>Unemployment spiked to 7.07% in August 2020 and has fallen every year since, to 4.91% in 2024.</p>' +
    sourceLine('BPS, labour force surveys (August each year)') + '</article>' +
    '</section>' +
    '<section class="grid-two">' +
    '<article class="card"><h2>Health and education</h2>' +
    '<dl class="facts"><dt>Life expectancy</dt><dd>74.0 years at birth (2024)</dd>' +
    '<dt>Human Development Index</dt><dd>75.02 (2024), up from 74.39 in 2023</dd>' +
    '<dt>Literacy, age 15 and over</dt><dd>About 96% (2023)</dd>' +
    '<dt>Schooling, age 15 and over</dt><dd>9.7 years on average (2024)</dd></dl>' +
    sourceLine('BPS, HDI and education statistics') + '</article>' +
    '<article class="card"><h2>Work</h2>' +
    '<dl class="facts"><dt>Labour force</dt><dd>About 152 million people (August 2024)</dd>' +
    '<dt>Working</dt><dd>About 144 million people</dd>' +
    '<dt>Informal work</dt><dd>About 59% of workers</dd>' +
    '<dt>Minimum wage</dt><dd>Set by each province every year</dd></dl>' +
    sourceLine('BPS, labour force survey August 2024') + '</article>' +
    '</section>';
}

export function regionsView(query, sort) {
  const q = (query || '').trim().toLowerCase();
  let list = PROVINCES.slice();
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  if (sort === 'density') list.sort((a, b) => density(b) - density(a));
  else if (sort === 'area') list.sort((a, b) => b.area - a.area);
  else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => b.pop - a.pop);
  return '' +
    '<section class="page-head"><h1>Regions</h1>' +
    '<p>All 38 provinces, about 283.5 million people in total. Search by province or capital, ' +
    'then sort by population, density, area or name.</p></section>' +
    '<section class="card"><form id="region-search" action="#/regions">' +
    '<label for="q">Search provinces</label>' +
    '<input id="q" name="q" type="search" placeholder="Try “Java” or “Makassar”" value="' + escapeHtml(query || '') + '">' +
    '<button type="submit">Search</button></form>' +
    '<div class="tabs">' +
    '<a class="tab' + (sort !== 'density' && sort !== 'area' && sort !== 'name' ? ' active' : '') + '" href="#/regions/population">Population</a>' +
    '<a class="tab' + (sort === 'density' ? ' active' : '') + '" href="#/regions/density">Density</a>' +
    '<a class="tab' + (sort === 'area' ? ' active' : '') + '" href="#/regions/area">Area</a>' +
    '<a class="tab' + (sort === 'name' ? ' active' : '') + '" href="#/regions/name">Name A–Z</a>' +
    '</div>' +
    '<p class="result-count">' + list.length + ' of 38 provinces shown.</p>' +
    '<div class="table-wrap"><table><thead><tr><th>Province</th><th>Capital</th><th>Population</th><th>Area (km²)</th><th>People per km²</th></tr></thead><tbody>' +
    list.map((p) => '<tr><td>' + p.name + '</td><td>' + p.capital + '</td><td>' + p.pop.toFixed(2) + ' million</td><td>' + fmtInt(p.area) + '</td><td>' + fmtInt(density(p)) + '</td></tr>').join('') +
    '</tbody></table></div>' +
    sourceLine('BPS, mid-year population estimates 2024; areas rounded') + '</section>';
}

export function aboutView() {
  return '' +
    '<section class="page-head"><h1>About this site</h1>' +
    '<p>NusaStat is an independent guide to Indonesia’s official statistics. It is not affiliated ' +
    'with BPS or any government body.</p></section>' +
    '<section class="card"><h2>Sources</h2>' +
    '<p>Every figure on this site comes from BPS — Statistics Indonesia, the country’s official ' +
    'statistics office: its GDP releases, consumer price index, labour force surveys, poverty ' +
    'profiles, human development reports and mid-year population estimates. Each figure shows its ' +
    'reference year beside it, and figures are rounded for display.</p>' +
    '<h2>How to use it</h2>' +
    '<p>Start on the overview for the headline numbers, open Economy for growth and prices, People ' +
    'for living standards, and Regions to compare all 38 provinces. The site is a set of static ' +
    'files: it needs no network connection once loaded and works on a phone as well as a desktop.</p>' +
    '<h2>Definitions</h2>' +
    '<dl class="facts"><dt>GDP</dt><dd>The value of all goods and services produced in the country.</dd>' +
    '<dt>Inflation</dt><dd>The yearly change in the consumer price index.</dd>' +
    '<dt>Poverty rate</dt><dd>The share of people living below the poverty line.</dd>' +
    '<dt>HDI</dt><dd>A 0–100 index combining health, education and income.</dd></dl>' +
    sourceLine('Definitions follow BPS publications') + '</section>';
}
