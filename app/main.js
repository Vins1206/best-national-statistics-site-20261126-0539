// Router and bootstrap. Reads the hash route, renders the matching view into
// #app, and marks the current nav link. No network request is made anywhere:
// every page is built from the data in data.js.

import { aboutView, economyView, overviewView, peopleView, populationView, regionsView } from './views.js';

const TITLES = {
  overview: 'NusaStat — Indonesia in numbers',
  population: 'Population — NusaStat',
  economy: 'Economy — NusaStat',
  people: 'People — NusaStat',
  regions: 'Regions — NusaStat',
  about: 'About — NusaStat',
};

function parseRoute() {
  const raw = window.location.hash.replace(/^#/, '');
  const [pathPart, queryPart] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const page = parts[0] || '';
  const arg = parts[1] || '';
  const query = new URLSearchParams(queryPart || '');
  return { page, arg, q: query.get('q') || '' };
}

export function render() {
  const { page, arg, q } = parseRoute();
  const app = document.getElementById('app');
  let html;
  let title;
  if (page === 'population') {
    html = populationView();
    title = TITLES.population;
  } else if (page === 'economy') {
    html = economyView(arg);
    title = TITLES.economy;
  } else if (page === 'people') {
    html = peopleView();
    title = TITLES.people;
  } else if (page === 'regions') {
    html = regionsView(q, arg);
    title = TITLES.regions;
  } else if (page === 'about') {
    html = aboutView();
    title = TITLES.about;
  } else {
    html = overviewView();
    title = TITLES.overview;
  }
  app.innerHTML = html;
  document.title = title;
  document.querySelectorAll('nav a').forEach((link) => {
    const key = link.getAttribute('data-page');
    const current = (page === '' && key === 'overview') || page === key ||
      (page === 'economy' && key === 'economy');
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
