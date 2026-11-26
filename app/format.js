// Small formatting helpers shared by the views and the charts.

export function fmtMillions(value) {
  return value.toFixed(2) + ' million';
}

export function fmtPercent(value) {
  return value.toFixed(2).replace(/\.00$/, '.0') + '%';
}

export function fmtInt(value) {
  return Math.round(value).toLocaleString('en-US');
}

export function density(province) {
  return (province.pop * 1000000) / province.area;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
