/* ============================================================
 * saju.js — Four Pillars (Saju) math, birthday-only edition.
 * Computes Year / Month / Day pillars from a Gregorian date.
 * The Hour pillar is intentionally omitted: no birth time needed.
 * Everything runs client-side. No servers, no APIs, no cost.
 * ============================================================ */

const STEMS = [
  { hanja: '甲', korean: 'Gap',    element: 'wood',  yin: false },
  { hanja: '乙', korean: 'Eul',    element: 'wood',  yin: true  },
  { hanja: '丙', korean: 'Byeong', element: 'fire',  yin: false },
  { hanja: '丁', korean: 'Jeong',  element: 'fire',  yin: true  },
  { hanja: '戊', korean: 'Mu',     element: 'earth', yin: false },
  { hanja: '己', korean: 'Gi',     element: 'earth', yin: true  },
  { hanja: '庚', korean: 'Gyeong', element: 'metal', yin: false },
  { hanja: '辛', korean: 'Sin',    element: 'metal', yin: true  },
  { hanja: '壬', korean: 'Im',     element: 'water', yin: false },
  { hanja: '癸', korean: 'Gye',    element: 'water', yin: true  },
];

const BRANCHES = [
  { hanja: '子', animal: 'Rat',     emoji: '🐭', element: 'water' },
  { hanja: '丑', animal: 'Ox',      emoji: '🐮', element: 'earth' },
  { hanja: '寅', animal: 'Tiger',   emoji: '🐯', element: 'wood'  },
  { hanja: '卯', animal: 'Rabbit',  emoji: '🐰', element: 'wood'  },
  { hanja: '辰', animal: 'Dragon',  emoji: '🐲', element: 'earth' },
  { hanja: '巳', animal: 'Snake',   emoji: '🐍', element: 'fire'  },
  { hanja: '午', animal: 'Horse',   emoji: '🐴', element: 'fire'  },
  { hanja: '未', animal: 'Goat',    emoji: '🐐', element: 'earth' },
  { hanja: '申', animal: 'Monkey',  emoji: '🐵', element: 'metal' },
  { hanja: '酉', animal: 'Rooster', emoji: '🐔', element: 'metal' },
  { hanja: '戌', animal: 'Dog',     emoji: '🐶', element: 'earth' },
  { hanja: '亥', animal: 'Pig',     emoji: '🐷', element: 'water' },
];

const ELEMENTS = {
  wood:  { label: 'Wood',  emoji: '🌿', color: '#57b98a' },
  fire:  { label: 'Fire',  emoji: '🔥', color: '#ff7b6b' },
  earth: { label: 'Earth', emoji: '⛰️', color: '#e4a944' },
  metal: { label: 'Metal', emoji: '✨', color: '#9aa7bd' },
  water: { label: 'Water', emoji: '💧', color: '#5f93ef' },
};

// Generating cycle: each element feeds the next.
const FEEDS = { wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood' };
const FED_BY = { fire: 'wood', earth: 'fire', metal: 'earth', water: 'metal', wood: 'water' };

/* ---- Solar-term boundaries (the 12 "jie" that start saju months) ----
 * Classic approximation formula: day = floor(y * 0.2422 + C) - leapAdj,
 * where y = last two digits of the year, C differs per century, and the
 * leap adjustment uses (y-1)/4 for Jan/Feb terms. Accurate to the day
 * for 1900–2099, which is all this app needs. */
const JIE = [
  { month: 2,  c20: 4.6295, c21: 3.87   }, // Ipchun  (start of spring → Tiger month)
  { month: 3,  c20: 6.3826, c21: 5.63   }, // Gyeongchip
  { month: 4,  c20: 5.59,   c21: 4.81   }, // Cheongmyeong
  { month: 5,  c20: 6.318,  c21: 5.52   }, // Ipha
  { month: 6,  c20: 6.5,    c21: 5.678  }, // Mangjong
  { month: 7,  c20: 7.928,  c21: 7.108  }, // Soseo
  { month: 8,  c20: 8.35,   c21: 7.5    }, // Ipchu
  { month: 9,  c20: 8.44,   c21: 7.646  }, // Baekro
  { month: 10, c20: 9.098,  c21: 8.318  }, // Hallo
  { month: 11, c20: 8.218,  c21: 7.438  }, // Ipdong
  { month: 12, c20: 7.9,    c21: 7.18   }, // Daeseol
  { month: 1,  c20: 6.11,   c21: 5.4055 }, // Sohan
];

function jieDay(year, term) {
  const c = year >= 2000 ? term.c21 : term.c20;
  const y = year % 100;
  const leapAdj = term.month <= 2 ? Math.floor((y - 1) / 4) : Math.floor(y / 4);
  return Math.floor(y * 0.2422 + c) - leapAdj;
}

/* ---- Day pillar via Julian Day Number ----
 * (JDN + 49) % 60 gives the sexagenary day index (0 = 甲子).
 * Anchors verified: 1949-10-01 → 甲子, 2000-01-01 → 戊午. */
function dayPillar(y, m, d) {
  const a = Math.floor((14 - m) / 12);
  const yy = y + 4800 - a;
  const mm = m + 12 * a - 3;
  const jdn = d + Math.floor((153 * mm + 2) / 5) + 365 * yy +
    Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  const idx = (jdn + 49) % 60;
  return { stem: idx % 10, branch: idx % 12 };
}

/* ---- Year pillar: the saju year begins at Ipchun (~Feb 4), not Jan 1 ---- */
function yearPillar(y, m, d) {
  const ipchun = jieDay(y, JIE[0]);
  const solarYear = (m < 2 || (m === 2 && d < ipchun)) ? y - 1 : y;
  const idx = ((solarYear - 4) % 60 + 60) % 60;
  return { stem: idx % 10, branch: idx % 12, solarYear };
}

/* ---- Month pillar: month index 0 = Tiger month (starts at Ipchun) ---- */
function monthPillar(y, m, d, yearStem) {
  let mi;
  if (m === 1) {
    mi = d >= jieDay(y, JIE[11]) ? 11 : 10; // Sohan → Ox month, else still Rat
  } else if (m === 2) {
    mi = d >= jieDay(y, JIE[0]) ? 0 : 11;   // Ipchun → Tiger month, else still Ox
  } else {
    mi = d >= jieDay(y, JIE[m - 2]) ? m - 2 : m - 3;
  }
  // "Five Tigers" rule: the Tiger month's stem is set by the year stem.
  const firstStem = ((yearStem % 5) * 2 + 2) % 10;
  return { stem: (firstStem + mi) % 10, branch: (mi + 2) % 12 };
}

/* ---- Public API ---- */
function computeSaju(y, m, d) {
  const year = yearPillar(y, m, d);
  const month = monthPillar(y, m, d, year.stem);
  const day = dayPillar(y, m, d);

  const pillars = [
    { label: 'Year',  sub: 'your roots',      ...year  },
    { label: 'Month', sub: 'your inner world', ...month },
    { label: 'Day',   sub: 'the real you',     ...day   },
  ];

  // Element mix across 3 stems + 3 branches (6 units total).
  const mix = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  for (const p of pillars) {
    mix[STEMS[p.stem].element]++;
    mix[BRANCHES[p.branch].element]++;
  }

  return {
    pillars,
    dayMaster: day.stem,
    zodiac: BRANCHES[year.branch],
    zodiacElement: STEMS[year.stem].element,
    mix,
    // Heavenly-stem combination: each stem pairs with the one 5 steps away.
    bestie: (day.stem + 5) % 10,
  };
}

function daysInMonth(y, m) {
  return new Date(y, m, 0).getDate();
}
