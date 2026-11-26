// SVG chart builders. Every chart is drawn from the data in data.js, with no
// library and no network request: plain SVG strings the views drop into the
// page. Bars and points carry their values as text, so a chart stays readable
// even without colour.

function svgOpen(width, height, label) {
  return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img" aria-label="' + label + '">';
}

function niceMax(values) {
  const max = Math.max.apply(null, values.map(Math.abs));
  if (max <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / step) * step;
}

// Vertical bar chart for a year series, e.g. GDP growth or inflation.
export function barChart(series, options) {
  const width = 640;
  const height = 300;
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 26;
  const max = niceMax(series.map((d) => d.value));
  const min = Math.min(0, Math.min.apply(null, series.map((d) => d.value)));
  const span = max - min;
  const plotW = width - padLeft - 16;
  const plotH = height - padTop - padBottom;
  const slot = plotW / series.length;
  const barW = Math.min(42, slot * 0.62);
  const yFor = (v) => padTop + ((max - v) / span) * plotH;
  const zeroY = yFor(0);
  let out = svgOpen(width, height, options.label);
  out += '<line x1="' + padLeft + '" y1="' + zeroY + '" x2="' + (width - 16) + '" y2="' + zeroY + '" stroke="#94a3b8" stroke-width="1"/>';
  out += '<text x="8" y="' + (padTop + 4) + '" font-size="11" fill="#64748b">' + max + '</text>';
  out += '<text x="8" y="' + (zeroY + 4) + '" font-size="11" fill="#64748b">0</text>';
  series.forEach((d, i) => {
    const x = padLeft + i * slot + (slot - barW) / 2;
    const y = yFor(Math.max(d.value, 0));
    const h = Math.abs(yFor(d.value) - zeroY);
    const fill = d.value < 0 ? '#dc2626' : '#0e7490';
    out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) + '" rx="3" fill="' + fill + '"/>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 5).toFixed(1) + '" font-size="11" fill="#0f172a" text-anchor="middle">' + d.value.toFixed(2) + '</text>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (height - 10) + '" font-size="11" fill="#64748b" text-anchor="middle">' + d.year + '</text>';
  });
  out += '</svg>';
  return out;
}

// Line chart for a year series, e.g. poverty or unemployment.
export function lineChart(series, options) {
  const width = 640;
  const height = 300;
  const padLeft = 44;
  const padBottom = 30;
  const padTop = 26;
  const values = series.map((d) => d.value);
  const max = niceMax(values);
  const min = Math.min.apply(null, values);
  const floor = Math.floor(min);
  const span = max - floor || 1;
  const plotW = width - padLeft - 16;
  const plotH = height - padTop - padBottom;
  const xFor = (i) => padLeft + (i / (series.length - 1)) * plotW;
  const yFor = (v) => padTop + ((max - v) / span) * plotH;
  let out = svgOpen(width, height, options.label);
  out += '<line x1="' + padLeft + '" y1="' + yFor(floor) + '" x2="' + (width - 16) + '" y2="' + yFor(floor) + '" stroke="#94a3b8" stroke-width="1"/>';
  out += '<text x="8" y="' + (padTop + 4) + '" font-size="11" fill="#64748b">' + max + '</text>';
  out += '<text x="8" y="' + (yFor(floor) + 4) + '" font-size="11" fill="#64748b">' + floor + '</text>';
  const points = series.map((d, i) => xFor(i).toFixed(1) + ',' + yFor(d.value).toFixed(1)).join(' ');
  out += '<polyline points="' + points + '" fill="none" stroke="#0e7490" stroke-width="2.5" stroke-linejoin="round"/>';
  series.forEach((d, i) => {
    out += '<circle cx="' + xFor(i).toFixed(1) + '" cy="' + yFor(d.value).toFixed(1) + '" r="4" fill="#0e7490"/>';
    out += '<text x="' + xFor(i).toFixed(1) + '" y="' + (yFor(d.value) - 9).toFixed(1) + '" font-size="11" fill="#0f172a" text-anchor="middle">' + d.value.toFixed(2) + '</text>';
    out += '<text x="' + xFor(i).toFixed(1) + '" y="' + (height - 10) + '" font-size="11" fill="#64748b" text-anchor="middle">' + d.year + '</text>';
  });
  out += '</svg>';
  return out;
}

// Horizontal bars for ranked categories, e.g. provinces or sectors.
export function hbarChart(rows, options) {
  const width = 640;
  const rowH = 34;
  const height = rows.length * rowH + 14;
  const padLeft = 190;
  const max = Math.max.apply(null, rows.map((r) => r.value));
  let out = svgOpen(width, height, options.label);
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const barW = ((r.value / max) * (width - padLeft - 64)).toFixed(1);
    out += '<text x="' + (padLeft - 8) + '" y="' + (y + 15) + '" font-size="12" fill="#0f172a" text-anchor="end">' + r.label + '</text>';
    out += '<rect x="' + padLeft + '" y="' + y + '" width="' + barW + '" height="20" rx="3" fill="#0e7490"/>';
    out += '<text x="' + (padLeft + Number(barW) + 6) + '" y="' + (y + 15) + '" font-size="12" fill="#0f172a">' + r.display + '</text>';
  });
  out += '</svg>';
  return out;
}
