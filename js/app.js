/* ============================================================
 * app.js — UI glue for Saju Pals. No frameworks, no build step.
 * ============================================================ */

const $ = (sel) => document.querySelector(sel);

const monthSel = $('#month');
const daySel = $('#day');
const yearSel = $('#year');

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

function fillSelect(sel, options, selected) {
  sel.innerHTML = options
    .map(([v, label]) => `<option value="${v}" ${v === selected ? 'selected' : ''}>${label}</option>`)
    .join('');
}

function initInputs() {
  const now = new Date();
  fillSelect(monthSel, MONTH_NAMES.map((n, i) => [i + 1, n]), 6);
  const years = [];
  for (let y = now.getFullYear(); y >= 1920; y--) years.push([y, y]);
  fillSelect(yearSel, years, 1995);
  syncDays();
}

function syncDays() {
  const max = daysInMonth(+yearSel.value, +monthSel.value);
  const keep = Math.min(+daySel.value || 15, max);
  fillSelect(daySel, Array.from({ length: max }, (_, i) => [i + 1, i + 1]), keep);
}

monthSel.addEventListener('change', syncDays);
yearSel.addEventListener('change', syncDays);

/* ---------- rendering ---------- */

function pillarCard(p) {
  const s = STEMS[p.stem];
  const b = BRANCHES[p.branch];
  return `
    <div class="pillar">
      <div class="pillar-label">${p.label} <span>· ${p.sub}</span></div>
      <div class="pillar-hanja">${s.hanja}${b.hanja}</div>
      <div class="pillar-desc">
        ${s.yin ? 'Yin' : 'Yang'} ${ELEMENTS[s.element].label} ${b.animal} ${b.emoji}
      </div>
    </div>`;
}

function mixBars(mix) {
  const total = Object.values(mix).reduce((a, b) => a + b, 0);
  return Object.entries(ELEMENTS).map(([key, el]) => {
    const pct = Math.round((mix[key] / total) * 100);
    return `
      <div class="mix-row">
        <span class="mix-name">${el.emoji} ${el.label}</span>
        <div class="mix-track"><div class="mix-fill" style="width:${pct}%;background:${el.color}"></div></div>
        <span class="mix-pct">${pct}%</span>
      </div>`;
  }).join('');
}

function render(result) {
  const c = CHARACTERS[result.dayMaster];
  const stem = STEMS[result.dayMaster];
  const el = ELEMENTS[c.element];
  const bestie = CHARACTERS[result.bestie];
  const rechargeEl = FED_BY[c.element];
  const hypeEl = FEEDS[c.element];
  const rechargePals = CHARACTERS.filter((x) => x.element === rechargeEl);
  const hypePals = CHARACTERS.filter((x) => x.element === hypeEl);
  const zodiacEl = ELEMENTS[result.zodiacElement];

  $('#result').innerHTML = `
    <section class="card hero" style="--accent:${el.color}">
      <div class="hero-art">${c.svg}</div>
      <p class="hero-kicker">Your Day Master is ${stem.hanja} ${stem.korean} — ${c.polarity} ${el.label}</p>
      <h2 class="hero-name">${c.name} <span>${c.title} ${c.charEmoji}</span></h2>
      <p class="hero-tagline">“${c.tagline}”</p>
      <p class="hero-vibe">${c.vibe}</p>
    </section>

    <section class="card">
      <h3>The good stuff ✨</h3>
      <ul class="traits">${c.strengths.map((s) => `<li>${s}</li>`).join('')}</ul>
      <h3>The... growth areas 🙃</h3>
      <ul class="traits struggles">${c.struggles.map((s) => `<li>${s}</li>`).join('')}</ul>
    </section>

    <section class="card">
      <h3>Your three pillars 🏛️</h3>
      <p class="hint">Read from your birthday alone — no birth time needed.</p>
      <div class="pillars">${result.pillars.map(pillarCard).join('')}</div>
    </section>

    <section class="card">
      <h3>Your element mix 🧪</h3>
      <div class="mix">${mixBars(result.mix)}</div>
    </section>

    <section class="card">
      <h3>Your squad 💞</h3>
      <div class="squad">
        <div class="squad-item">
          <div class="squad-art">${bestie.svg}</div>
          <div>
            <strong>Cosmic bestie: ${bestie.name}</strong>
            <p>Your Day Masters form a classic saju pair — instant, inexplicable click.</p>
          </div>
        </div>
        <div class="squad-item">
          <div class="squad-art">${rechargePals[0].svg}</div>
          <div>
            <strong>${rechargePals.map((p) => p.name).join(' & ')}</strong>
            <p>${SQUAD_COPY.recharge(rechargeEl)}. Keep them close on rough weeks.</p>
          </div>
        </div>
        <div class="squad-item">
          <div class="squad-art">${hypePals[0].svg}</div>
          <div>
            <strong>${hypePals.map((p) => p.name).join(' & ')}</strong>
            <p>${SQUAD_COPY.hype(hypeEl)}. You're their favorite person and they should say it more.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="card zodiac">
      <h3>Your sidekick 🐾</h3>
      <p class="zodiac-line">
        <span class="zodiac-emoji">${result.zodiac.emoji}</span>
        The <strong>${zodiacEl.label} ${result.zodiac.animal}</strong> — ${ZODIAC_LINES[result.zodiac.animal]}
      </p>
    </section>

    <div class="actions">
      <button id="share" class="btn primary">Share my character 📤</button>
      <button id="again" class="btn ghost">Try another birthday</button>
    </div>
    <p class="fine-print">For fun & self-reflection — not a substitute for professional advice (or free will).</p>
  `;

  $('#share').addEventListener('click', () => shareResult(c));
  $('#again').addEventListener('click', () => {
    $('#result').innerHTML = '';
    $('#intro').scrollIntoView({ behavior: 'smooth' });
  });

  $('#result').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

async function shareResult(c) {
  const text = `I'm ${c.name}, ${c.title} ${c.charEmoji} — my Korean saju birthday character! "${c.tagline}" Find yours:`;
  const url = location.href.split('#')[0];
  try {
    if (navigator.share) {
      await navigator.share({ title: 'Saju Pals', text, url });
      return;
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    toast('Copied to clipboard! 📋');
  } catch (e) {
    /* user cancelled the share sheet — nothing to do */
  }
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

$('#reveal').addEventListener('click', () => {
  const result = computeSaju(+yearSel.value, +monthSel.value, +daySel.value);
  render(result);
});

initInputs();
