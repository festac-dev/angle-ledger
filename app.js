import { tendencies, SAMPLE_NOTICE } from './data.mjs';
import { filterTendencies } from './scoring.mjs';

const teamFilter = document.querySelector('#teamFilter');
const mapFilter = document.querySelector('#mapFilter');
const sideFilter = document.querySelector('#sideFilter');
const board = document.querySelector('#mapBoard');
const boardTitle = document.querySelector('#boardTitle');
const boardNote = document.querySelector('#boardNote');
const receipt = document.querySelector('#receipt');
const ranking = document.querySelector('#ranking');
const copyStatus = document.querySelector('#copyStatus');

let layer = 'Operator';
let selectedZone = null;
let current = [];

document.querySelector('#sampleNotice').textContent = SAMPLE_NOTICE;
fillSelect(teamFilter, unique(tendencies.map((item) => item.team)));
fillSelect(mapFilter, unique(tendencies.map((item) => item.map)));

teamFilter.addEventListener('change', render);
mapFilter.addEventListener('change', render);
sideFilter.addEventListener('change', render);
document.querySelectorAll('[data-layer]').forEach((button) => {
  button.addEventListener('click', () => {
    layer = button.dataset.layer;
    document.querySelectorAll('[data-layer]').forEach((item) => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    selectedZone = null;
    render();
  });
});
document.querySelector('#copySummary').addEventListener('click', copySummary);
document.querySelector('#printReport').addEventListener('click', () => window.print());

render();

function render() {
  current = filterTendencies(tendencies, {
    team: teamFilter.value,
    map: mapFilter.value,
    side: sideFilter.value,
    layer,
  });
  if (!current.some((item) => item.zone === selectedZone)) selectedZone = current[0]?.zone ?? null;
  const selected = current.find((item) => item.zone === selectedZone) ?? current[0];

  boardTitle.textContent = `${teamFilter.value} · ${mapFilter.value} · ${sideFilter.value}`;
  boardNote.textContent = layer === 'Utility'
    ? 'Points are utility cast origins, not landing locations.'
    : 'Points are Operator setup zones from aggregate sample data.';
  renderBoard(selected);
  renderReceipt(selected);
  renderRanking(selected);
}

function renderBoard(selected) {
  if (!current.length) {
    board.innerHTML = '<p class="empty">No tendencies for this filter combination.</p>';
    return;
  }
  const lanes = `
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="rgba(255,255,255,.08)" stroke-width=".35"/></pattern></defs>
      <rect width="100" height="100" fill="url(#grid)"/>
      <path d="M8 82 C24 66 20 38 38 28 S72 18 90 10" fill="none" stroke="rgba(184,230,46,.42)" stroke-width="5" stroke-linecap="round"/>
      <path d="M12 18 C34 28 42 48 58 58 S82 76 92 88" fill="none" stroke="rgba(25,184,201,.36)" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 4 V96 M4 50 H96" stroke="rgba(255,255,255,.13)" stroke-width=".5" stroke-dasharray="2 2"/>
      <rect x="4" y="4" width="25" height="25" fill="none" stroke="rgba(255,255,255,.28)"/>
      <rect x="71" y="71" width="25" height="25" fill="none" stroke="rgba(255,255,255,.28)"/>
    </svg>
    <span class="site-label site-a">A SIDE</span>
    <span class="site-label site-mid">MID</span>
    <span class="site-label site-b">B SIDE</span>`;
  const points = current.map((item) => {
    const size = 54 + Math.round(item.rate * 58);
    const labelTop = Math.min(92, item.y + 9);
    return `
      <button type="button" class="heat-point ${className(item.state)} ${item.zone === selected?.zone ? 'selected' : ''}"
        data-zone="${escapeHtml(item.zone)}"
        style="left:${item.x}%;top:${item.y}%;width:${size}px;height:${size}px"
        aria-label="${escapeHtml(item.zone)}: ${item.roundsWithEvent} of ${item.roundsObserved} rounds, ${item.state}">
        ${item.roundsWithEvent}/${item.roundsObserved}
      </button>
      <span class="point-label" style="left:${item.x}%;top:${labelTop}%">${escapeHtml(item.zone)}</span>`;
  }).join('');
  board.innerHTML = lanes + points;
  board.querySelectorAll('[data-zone]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedZone = button.dataset.zone;
      render();
    });
  });
}

function renderReceipt(item) {
  if (!item) {
    receipt.innerHTML = '<p>No receipt available for this filter combination.</p>';
    return;
  }
  const layerNoun = item.layer === 'Utility' ? 'utility cast origin' : 'Operator setup';
  receipt.innerHTML = `
    <span class="state ${className(item.state)}">${item.state}</span>
    <h2 class="receipt-zone">${escapeHtml(item.zone)}</h2>
    <p class="receipt-claim">This ${layerNoun} appeared in <strong>${item.roundsWithEvent} of ${item.roundsObserved}</strong> ${item.side.toLowerCase()} rounds, most often in the <strong>${item.timeBucket}</strong> window.</p>
    <div class="score-row">
      <span class="score">${item.score}</span>
      <span class="score-label">predictability score<br>ranking aid, not win probability</span>
    </div>
    <div class="receipt-grid">
      <div><span>Rate</span><strong>${percent(item.rate)}</strong></div>
      <div><span>95% interval</span><strong>${percent(item.low)}–${percent(item.high)}</strong></div>
      <div><span>Events</span><strong>${item.eventCount}</strong></div>
      <div><span>Trend</span><strong>${item.trend}</strong></div>
      <div><span>Recent vs earlier</span><strong>${percent(item.recentRate)} vs ${percent(item.earlierRate)}</strong></div>
      <div><span>Last seen</span><strong>${item.lastSeen}</strong></div>
    </div>
    <div class="anti">
      <strong>Anti-strat card</strong>
      <p>${escapeHtml(item.antiStrat)}</p>
    </div>`;
}

function renderRanking(selected) {
  if (!current.length) {
    ranking.innerHTML = '<p class="empty">Try another opponent, map, side, or layer.</p>';
    return;
  }
  ranking.innerHTML = current.map((item, index) => `
    <button type="button" class="rank-card ${item.zone === selected?.zone ? 'selected' : ''}" data-zone="${escapeHtml(item.zone)}">
      <span class="rank-top"><span>#${index + 1} · ${item.state}</span><span>${item.timeBucket}</span></span>
      <h3>${escapeHtml(item.zone)}</h3>
      <p>${item.roundsWithEvent}/${item.roundsObserved} rounds · ${percent(item.rate)} · 95% interval ${percent(item.low)}–${percent(item.high)} · ${item.trend}</p>
      <span class="rank-score">${item.score}</span> <span>predictability</span>
    </button>`).join('');
  ranking.querySelectorAll('[data-zone]').forEach((button) => {
    button.addEventListener('click', () => {
      selectedZone = button.dataset.zone;
      render();
      document.querySelector('.receipt-panel').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}

async function copySummary() {
  if (!current.length) return;
  const lines = [
    `Angle Ledger coach summary — ${teamFilter.value}, ${mapFilter.value}, ${sideFilter.value}, ${layer}`,
    SAMPLE_NOTICE,
    '',
    ...current.slice(0, 3).map((item, index) =>
      `${index + 1}. ${item.zone}: ${item.roundsWithEvent}/${item.roundsObserved} rounds (${percent(item.rate)}, 95% interval ${percent(item.low)}–${percent(item.high)}), ${item.state}, ${item.trend}. Anti-strat: ${item.antiStrat}`),
  ];
  try {
    await navigator.clipboard.writeText(lines.join('\n'));
    copyStatus.textContent = 'Coach summary copied.';
  } catch {
    copyStatus.textContent = 'Copy was blocked by the browser. Use Print one-page report instead.';
  }
}

function fillSelect(select, values) {
  select.innerHTML = values.map((value) => `<option>${escapeHtml(value)}</option>`).join('');
}
function unique(values) { return [...new Set(values)]; }
function percent(value) { return `${Math.round(value * 100)}%`; }
function className(value) { return value.replaceAll(' ', '-'); }
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
