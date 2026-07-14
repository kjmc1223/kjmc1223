/* ============================================================
 * characters.js — the 10 Saju Pals, one per Day Master stem.
 * Tone: Co-Star-style wit + The Pattern-style psychology,
 * written for a US audience. All art is inline SVG (zero assets).
 * ============================================================ */

// Shared kawaii face. Position tweakable per character.
function face(x, y, scale = 1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <circle cx="-11" cy="0" r="3.2" fill="#3b2f3f"/>
    <circle cx="11" cy="0" r="3.2" fill="#3b2f3f"/>
    <circle cx="-10" cy="-1.2" r="1.1" fill="#fff"/>
    <circle cx="12" cy="-1.2" r="1.1" fill="#fff"/>
    <path d="M -4 6 Q 0 10 4 6" stroke="#3b2f3f" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <ellipse cx="-17" cy="6" rx="4" ry="2.6" fill="#ff9d9d" opacity=".55"/>
    <ellipse cx="17" cy="6" rx="4" ry="2.6" fill="#ff9d9d" opacity=".55"/>
  </g>`;
}

const CHARACTERS = [
  {
    // 甲 — Yang Wood
    name: 'Oakley',
    title: 'the Mighty Oak',
    charEmoji: '🌳',
    element: 'wood',
    polarity: 'Yang',
    tagline: 'Born to stand tall. Refuses to bend. Occasionally refuses to listen, too.',
    vibe: `You're the friend with a five-year plan and a strong opinion about everyone else's. People orbit you because you radiate "I've got this" energy — and honestly, you usually do. You grow through everything: bad jobs, bad dates, bad haircuts. Straight up, always up.`,
    strengths: ['Natural-born leader', 'Unshakeable integrity', 'Always growing, always upgrading'],
    struggles: ['Stubborn as, well, a tree', 'Allergic to asking for help', 'Snaps instead of bends under pressure'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Oakley the Mighty Oak">
      <rect x="52" y="76" width="16" height="30" rx="7" fill="#9c6b43"/>
      <circle cx="40" cy="52" r="24" fill="#5fbd8b"/>
      <circle cx="80" cy="52" r="24" fill="#57b483"/>
      <circle cx="60" cy="38" r="26" fill="#6cc997"/>
      <circle cx="60" cy="52" r="30" fill="#79d4a3"/>
      <circle cx="86" cy="30" r="5" fill="#aef0cd"/>
      ${face(60, 52)}
    </svg>`,
  },
  {
    // 乙 — Yin Wood
    name: 'Ivy',
    title: 'the Clever Vine',
    charEmoji: '🌿',
    element: 'wood',
    polarity: 'Yin',
    tagline: `Doesn't break down walls. Grows around them. Waves on the way past.`,
    vibe: `You've never lost an argument — because nobody realizes you're having one. You're soft-spoken, endlessly adaptable, and quietly unkillable. Life throws concrete at you and you treat it like a trellis. People underestimate you exactly once.`,
    strengths: ['Bends without breaking', 'Charms literally everyone', 'Finds a way. Every time.'],
    struggles: ['Chronic people-pleasing', 'Decision paralysis at restaurants', 'Wraps a little tight when insecure'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Ivy the Clever Vine">
      <path d="M60 112 C 54 88 68 82 60 62" stroke="#5cae7c" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="48" rx="26" ry="30" fill="#8fd9a8"/>
      <path d="M60 18 Q 78 8 84 22 Q 70 28 60 18" fill="#65c286"/>
      <path d="M38 84 Q 22 82 24 70 Q 36 70 38 84" fill="#65c286"/>
      <path d="M82 88 Q 96 90 96 78 Q 86 76 82 88" fill="#65c286"/>
      ${face(60, 48)}
    </svg>`,
  },
  {
    // 丙 — Yang Fire
    name: 'Sol',
    title: 'the Walking Sunshine',
    charEmoji: '☀️',
    element: 'fire',
    polarity: 'Yang',
    tagline: 'Lights up every room. Occasionally burns one down.',
    vibe: `Main-character energy, but make it generous. You don't enter rooms, you happen to them. Your warmth is real, your enthusiasm is contagious, and your attention span is... a work in progress. You give everything 100% — for about 72 hours.`,
    strengths: ['Contagious optimism', 'Gives without keeping score', 'Makes strangers feel famous'],
    struggles: ['Burnout speedrun champion', 'Boredom is physical pain', 'Drama finds you (you leave the door open)'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Sol the Walking Sunshine">
      <g stroke="#ffb64d" stroke-width="7" stroke-linecap="round">
        <line x1="60" y1="8" x2="60" y2="20"/><line x1="60" y1="100" x2="60" y2="112"/>
        <line x1="8" y1="60" x2="20" y2="60"/><line x1="100" y1="60" x2="112" y2="60"/>
        <line x1="23" y1="23" x2="32" y2="32"/><line x1="88" y1="88" x2="97" y2="97"/>
        <line x1="23" y1="97" x2="32" y2="88"/><line x1="88" y1="32" x2="97" y2="23"/>
      </g>
      <circle cx="60" cy="60" r="34" fill="#ffcf5c"/>
      <circle cx="60" cy="60" r="27" fill="#ffdd82"/>
      ${face(60, 60)}
    </svg>`,
  },
  {
    // 丁 — Yin Fire
    name: 'Ember',
    title: 'the Cozy Flame',
    charEmoji: '🕯️',
    element: 'fire',
    polarity: 'Yin',
    tagline: 'Small flame. Big warmth. Sees through everyone — loves them anyway.',
    vibe: `You're the 2am-conversation friend. Where Sol floods a stadium, you light one perfect reading nook. You notice everything: the mood shift, the fake laugh, the text left on read. Your warmth is quieter but it never goes out — and neither do your grudges, lovingly maintained like houseplants.`,
    strengths: ['Borderline psychic intuition', 'Loyal to the last spark', 'Makes people feel truly seen'],
    struggles: ['Overthinks at 2am, on schedule', 'Personal weather system (moody)', 'Keeps grudges warm indefinitely'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Ember the Cozy Flame">
      <path d="M60 10 C 84 38 92 56 88 76 C 84 96 72 106 60 106 C 48 106 36 96 32 76 C 28 56 36 38 60 10" fill="#ff8f61"/>
      <path d="M60 34 C 74 52 78 62 75 76 C 72 88 66 94 60 94 C 54 94 48 88 45 76 C 42 62 46 52 60 34" fill="#ffc46b"/>
      ${face(60, 70, .92)}
    </svg>`,
  },
  {
    // 戊 — Yang Earth
    name: 'Boulder',
    title: 'the Gentle Mountain',
    charEmoji: '⛰️',
    element: 'earth',
    polarity: 'Yang',
    tagline: `Everyone's emergency contact. Mountains don't move — that's the point.`,
    vibe: `You are the group chat's designated adult. Steady, unbothered, quietly carrying everyone's chaos like a weighted blanket. When the world panics, you make tea. Change is not your love language — you've had the same order at your favorite place since 2016 and you will die on that hill. You ARE the hill.`,
    strengths: ['Unshakeable in a crisis', 'Keeps every promise', 'Human weighted blanket'],
    struggles: ['Treats change as a personal insult', 'Feelings exit via one slow door', `"Immovable" cuts both ways`],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Boulder the Gentle Mountain">
      <path d="M60 14 C 78 14 100 74 106 96 C 108 104 102 108 94 108 L 26 108 C 18 108 12 104 14 96 C 20 74 42 14 60 14" fill="#c9a06c"/>
      <path d="M60 14 C 68 14 76 30 80 42 C 72 50 66 44 60 50 C 54 44 48 50 40 42 C 44 30 52 14 60 14" fill="#f3ede4"/>
      ${face(60, 74)}
    </svg>`,
  },
  {
    // 己 — Yin Earth
    name: 'Terra',
    title: 'the Secret Garden',
    charEmoji: '🌱',
    element: 'earth',
    polarity: 'Yin',
    tagline: 'Grows people for a living. Forgets to water herself.',
    vibe: `You're where broken things come to get better. Friends, plants, sourdough starters, that one coworker going through it — everything thrives in your care. You give quiet, unglamorous, life-changing support and wave it off as "no big deal." It's a big deal. Someone should be taking care of YOU, and you know it, and you'll deflect this sentence too.`,
    strengths: ['Makes everything (and everyone) grow', 'Listens like it pays rent', 'Wise without being preachy'],
    struggles: [`Own needs? Never met her`, 'Professional-grade worrier', `"Yes" is the default setting`],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Terra the Secret Garden">
      <path d="M14 108 C 14 76 34 58 60 58 C 86 58 106 76 106 108 Z" fill="#c98d5f"/>
      <path d="M60 58 C 60 44 60 38 60 30" stroke="#5cae7c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M60 34 Q 44 32 42 18 Q 58 18 60 34" fill="#7ccb96"/>
      <path d="M60 30 Q 76 28 78 14 Q 62 14 60 30" fill="#8fd9a8"/>
      <circle cx="34" cy="96" r="4" fill="#ffb0c4"/>
      <circle cx="88" cy="92" r="4" fill="#ffd67e"/>
      ${face(60, 84)}
    </svg>`,
  },
  {
    // 庚 — Yang Metal
    name: 'Forge',
    title: 'the Iron Heart',
    charEmoji: '⚔️',
    element: 'metal',
    polarity: 'Yang',
    tagline: 'Cuts through nonsense. Sometimes through feelings. Working on it.',
    vibe: `You have a justice reflex. Line-cutters, liars, and group-project freeloaders fear you on instinct. You say the thing everyone's thinking, decide in seconds, and never look back. Underneath the armor there's a marshmallow — but the armor stays ON, and honestly? Respect.`,
    strengths: ['Decides while others deliberate', 'Fierce, ride-or-die loyalty', 'Built-in nonsense detector'],
    struggles: ['Blunt-force honesty', 'All-or-nothing operating system', 'Soft inside, will deny under oath'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Forge the Iron Heart">
      <path d="M60 12 L 100 26 L 100 62 C 100 88 82 102 60 110 C 38 102 20 88 20 62 L 20 26 Z" fill="#aab6c8"/>
      <path d="M60 22 L 91 33 L 91 61 C 91 82 76 94 60 101 C 44 94 29 82 29 61 L 29 33 Z" fill="#c6d0de"/>
      <path d="M60 40 C 55 34 46 36 46 44 C 46 51 54 55 60 60 C 66 55 74 51 74 44 C 74 36 65 34 60 40" fill="#ff8fa3"/>
      ${face(60, 76, .9)}
    </svg>`,
  },
  {
    // 辛 — Yin Metal
    name: 'Gem',
    title: 'the Polished Jewel',
    charEmoji: '💎',
    element: 'metal',
    polarity: 'Yin',
    tagline: 'Has taste. Knows it. Knows you know it.',
    vibe: `You were born with standards and you've been refining them since. Your eye for detail is surgical — one glance and you've clocked the typo, the fake designer bag, and the vibe. You sparkle hardest under pressure, like the actual gemstone you are. Criticism bounces off... eventually... after a brief 3-5 business days of internal screaming.`,
    strengths: ['Impeccable, non-negotiable taste', 'Precision in everything', 'Turns pressure into shine'],
    struggles: ['Perfectionism spiral, population: you', 'Critique hits like a meteor', 'Remembers everything. EVERYTHING.'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Gem the Polished Jewel">
      <path d="M36 22 L 84 22 L 106 50 L 60 106 L 14 50 Z" fill="#b9e2f5"/>
      <path d="M36 22 L 60 50 L 84 22 Z" fill="#dff2fb"/>
      <path d="M14 50 L 60 50 L 60 106 Z" fill="#9fd4ee"/>
      <path d="M60 50 L 106 50 L 60 106 Z" fill="#c5e8f8"/>
      <circle cx="88" cy="16" r="4" fill="#fff" opacity=".9"/>
      <circle cx="22" cy="34" r="3" fill="#fff" opacity=".8"/>
      ${face(60, 62, .95)}
    </svg>`,
  },
  {
    // 壬 — Yang Water
    name: 'Wave',
    title: 'the Open Ocean',
    charEmoji: '🌊',
    element: 'water',
    polarity: 'Yang',
    tagline: 'Contains multitudes. And at least three unfinished projects.',
    vibe: `Your brain has 47 tabs open and somehow they're all playing sound. Big ideas, big feelings, big plans to move abroad that you announce at brunch. You're deep in a way that surprises people who mistook you for just fun — the ocean has a surface AND a floor. Pinning you down is impossible; loving you is easy.`,
    strengths: ['Ideas on tap, always flowing', 'Fearless about the unknown', 'Deeper than advertised'],
    struggles: ['Commitment feels like a cage', 'Restless soul, restless browser tabs', 'Floods when overwhelmed'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Wave the Open Ocean">
      <path d="M12 78 C 24 60 30 46 28 30 C 46 34 58 46 62 60 C 74 52 92 54 104 44 C 104 74 88 104 56 106 C 32 108 14 96 12 78" fill="#6da4f2"/>
      <path d="M20 76 C 30 62 34 52 33 40 C 45 46 53 55 56 66 C 66 60 80 60 90 54 C 88 76 76 96 54 98 C 36 99 22 90 20 76" fill="#8cbaf6"/>
      <circle cx="90" cy="26" r="5" fill="#bcd9ff"/>
      <circle cx="102" cy="36" r="3" fill="#bcd9ff"/>
      ${face(54, 78, .95)}
    </svg>`,
  },
  {
    // 癸 — Yin Water
    name: 'Misty',
    title: 'the Morning Dew',
    charEmoji: '💧',
    element: 'water',
    polarity: 'Yin',
    tagline: 'Soft as rain. Patient enough to wear down stone.',
    vibe: `You feel everything — yours, theirs, the barista's, the dog's. You're gentle in a way people mistake for fragile, then watch you quietly outlast every storm. You dream in HD, keep secrets like a vault, and know things you were never told. Even you don't fully know you, and honestly, that's part of the aesthetic.`,
    strengths: ['Emotional night-vision', 'Heals people just by listening', 'Soft power, geological patience'],
    struggles: ['Absorbs moods like a sponge', 'Lives part-time in daydreams', 'A mystery, even to yourself'],
    svg: `<svg viewBox="0 0 120 120" role="img" aria-label="Misty the Morning Dew">
      <path d="M60 12 C 78 40 92 58 92 78 C 92 96 78 108 60 108 C 42 108 28 96 28 78 C 28 58 42 40 60 12" fill="#9ec4f5"/>
      <path d="M60 30 C 72 50 82 63 82 78 C 82 91 72 99 60 99 C 48 99 38 91 38 78 C 38 63 48 50 60 30" fill="#c3dbfa"/>
      <path d="M44 62 C 42 70 41 74 41 79 C 41 86 45 91 50 92" stroke="#eef6ff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
      ${face(60, 74, .95)}
    </svg>`,
  },
];

// One-liners for the zodiac-animal sidekick (year branch).
const ZODIAC_LINES = {
  Rat:     'Quick, charming, and always knows a shortcut.',
  Ox:      'Slow, steady, and completely unstoppable.',
  Tiger:   'Bold heart, zero chill, maximum courage.',
  Rabbit:  'Soft exterior, world-class survival instincts.',
  Dragon:  'Born extra. Will not be toning it down.',
  Snake:   'Mysterious, magnetic, three steps ahead.',
  Horse:   'Free spirit. Do not fence in. Ever.',
  Goat:    'Creative daydreamer with a heart of gold.',
  Monkey:  'The clever one. Yes, they know it.',
  Rooster: 'Sharp eye, sharper opinions, always on time.',
  Dog:     'Loyalty in its final, perfected form.',
  Pig:     'Generous, honest, and here for a good time.',
};

// Friendly labels for the element relationships shown in the squad section.
const SQUAD_COPY = {
  recharge: (el) => `${ELEMENTS[el].label} pals refill your battery`,
  hype: (el) => `You make ${ELEMENTS[el].label} pals shine brighter`,
};
