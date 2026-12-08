window.SUNSIGNS = window.SUNSIGNS || {};

window.SUNSIGNS.SIGN_ORDER = [
  "aries",
  "taurus",
  "gemini",
  "cancer",
  "leo",
  "virgo",
  "libra",
  "scorpio",
  "sagittarius",
  "capricorn",
  "aquarius",
  "pisces"
];

window.SUNSIGNS.SIGNS = {
  "aries": {
    "id": "aries",
    "icon": "./img/aries.png",
    "element": "fire",
    "quality": "cardinal",
    "rulingPlanet": "Mars",
    "birthStart": {
      "month": 3,
      "day": 21
    },
    "birthEnd": {
      "month": 4,
      "day": 20
    },
    "conceptionFrom": {
      "month": 6,
      "day": 13
    },
    "conceptionUntil": {
      "month": 7,
      "day": 20
    },
    "safeCoreFrom": {
      "month": 6,
      "day": 18
    },
    "safeCoreUntil": {
      "month": 7,
      "day": 15
    },
    "childCompat": [
      "leo",
      "sagittarius",
      "aquarius"
    ],
    "parentCompat": [
      "leo",
      "sagittarius",
      "aquarius"
    ],
    "childTraitsPos": [
      "Adventurous",
      "Courageous",
      "Enthusiastic",
      "Quick-witted",
      "Self-confident"
    ],
    "childTraitsNeg": [
      "Self-righteous",
      "Pushy",
      "Reckless",
      "Impatient",
      "Bragging"
    ],
    "parentTraitsPos": [
      "Courageous",
      "Enthusiastic",
      "Energetic",
      "Adventurous",
      "Direct"
    ],
    "parentTraitsNeg": [
      "Impulsive",
      "Impatient",
      "Abrupt",
      "Selfish",
      "Dominating tendency"
    ]
  },
  "taurus": {
    "id": "taurus",
    "icon": "./img/taurus.png",
    "element": "earth",
    "quality": "fixed",
    "rulingPlanet": "Venus",
    "birthStart": {
      "month": 4,
      "day": 21
    },
    "birthEnd": {
      "month": 5,
      "day": 21
    },
    "conceptionFrom": {
      "month": 7,
      "day": 14
    },
    "conceptionUntil": {
      "month": 8,
      "day": 20
    },
    "safeCoreFrom": {
      "month": 7,
      "day": 19
    },
    "safeCoreUntil": {
      "month": 8,
      "day": 15
    },
    "childCompat": [
      "virgo",
      "capricorn",
      "cancer"
    ],
    "parentCompat": [
      "virgo",
      "capricorn",
      "cancer"
    ],
    "childTraitsPos": [
      "Reliable",
      "Patient",
      "Loyal",
      "Practical",
      "Sensual"
    ],
    "childTraitsNeg": [
      "Stubborn",
      "Possessive",
      "Lazy",
      "Materialistic",
      "Inflexible"
    ],
    "parentTraitsPos": [
      "Reliable",
      "Patient",
      "Practical",
      "Devoted",
      "Sensual"
    ],
    "parentTraitsNeg": [
      "Stubborn",
      "Possessive",
      "Inflexible",
      "Materialistic",
      "Lazy"
    ]
  },
  "gemini": {
    "id": "gemini",
    "icon": "./img/gemini.png",
    "element": "air",
    "quality": "mutable",
    "rulingPlanet": "Mercury",
    "birthStart": {
      "month": 5,
      "day": 22
    },
    "birthEnd": {
      "month": 6,
      "day": 21
    },
    "conceptionFrom": {
      "month": 8,
      "day": 14
    },
    "conceptionUntil": {
      "month": 9,
      "day": 20
    },
    "safeCoreFrom": {
      "month": 8,
      "day": 19
    },
    "safeCoreUntil": {
      "month": 9,
      "day": 15
    },
    "childCompat": [
      "libra",
      "aquarius",
      "aries"
    ],
    "parentCompat": [
      "libra",
      "aquarius",
      "aries"
    ],
    "childTraitsPos": [
      "Versatile",
      "Curious",
      "Communicative",
      "Witty",
      "Sociable"
    ],
    "childTraitsNeg": [
      "Superficial",
      "Inconsistent",
      "Restless",
      "Gossipy",
      "Two-faced"
    ],
    "parentTraitsPos": [
      "Adaptable",
      "Curious",
      "Witty",
      "Communicative",
      "Versatile"
    ],
    "parentTraitsNeg": [
      "Superficial",
      "Indecisive",
      "Restless",
      "Inconsistent",
      "Nervous"
    ]
  },
  "cancer": {
    "id": "cancer",
    "icon": "./img/cancer.png",
    "element": "water",
    "quality": "cardinal",
    "rulingPlanet": "Moon",
    "birthStart": {
      "month": 6,
      "day": 22
    },
    "birthEnd": {
      "month": 7,
      "day": 23
    },
    "conceptionFrom": {
      "month": 9,
      "day": 14
    },
    "conceptionUntil": {
      "month": 10,
      "day": 22
    },
    "safeCoreFrom": {
      "month": 9,
      "day": 19
    },
    "safeCoreUntil": {
      "month": 10,
      "day": 17
    },
    "childCompat": [
      "scorpio",
      "pisces",
      "taurus"
    ],
    "parentCompat": [
      "scorpio",
      "pisces",
      "taurus"
    ],
    "childTraitsPos": [
      "Caring",
      "Intuitive",
      "Loyal",
      "Protective",
      "Imaginative"
    ],
    "childTraitsNeg": [
      "Moody",
      "Clingy",
      "Oversensitive",
      "Indirect",
      "Grudging"
    ],
    "parentTraitsPos": [
      "Caring",
      "Intuitive",
      "Loyal",
      "Protective",
      "Empathetic"
    ],
    "parentTraitsNeg": [
      "Moody",
      "Clingy",
      "Oversensitive",
      "Indirect",
      "Pessimistic"
    ]
  },
  "leo": {
    "id": "leo",
    "icon": "./img/leo.png",
    "element": "fire",
    "quality": "fixed",
    "rulingPlanet": "Sun",
    "birthStart": {
      "month": 7,
      "day": 24
    },
    "birthEnd": {
      "month": 8,
      "day": 23
    },
    "conceptionFrom": {
      "month": 10,
      "day": 16
    },
    "conceptionUntil": {
      "month": 11,
      "day": 22
    },
    "safeCoreFrom": {
      "month": 10,
      "day": 21
    },
    "safeCoreUntil": {
      "month": 11,
      "day": 17
    },
    "childCompat": [
      "sagittarius",
      "aries",
      "libra"
    ],
    "parentCompat": [
      "aries",
      "sagittarius",
      "libra"
    ],
    "childTraitsPos": [
      "Confident",
      "Generous",
      "Charismatic",
      "Creative",
      "Loyal"
    ],
    "childTraitsNeg": [
      "Arrogant",
      "Domineering",
      "Vain",
      "Stubborn",
      "Extravagant"
    ],
    "parentTraitsPos": [
      "Confident",
      "Generous",
      "Creative",
      "Loyal",
      "Charismatic"
    ],
    "parentTraitsNeg": [
      "Arrogant",
      "Stubborn",
      "Domineering",
      "Melodramatic",
      "Attention-seeking"
    ]
  },
  "virgo": {
    "id": "virgo",
    "icon": "./img/virgo.png",
    "element": "earth",
    "quality": "mutable",
    "rulingPlanet": "Mercury",
    "birthStart": {
      "month": 8,
      "day": 24
    },
    "birthEnd": {
      "month": 9,
      "day": 23
    },
    "conceptionFrom": {
      "month": 11,
      "day": 16
    },
    "conceptionUntil": {
      "month": 12,
      "day": 23
    },
    "safeCoreFrom": {
      "month": 11,
      "day": 21
    },
    "safeCoreUntil": {
      "month": 12,
      "day": 18
    },
    "childCompat": [
      "capricorn",
      "taurus",
      "cancer"
    ],
    "parentCompat": [
      "capricorn",
      "taurus",
      "cancer"
    ],
    "childTraitsPos": [
      "Analytical",
      "Reliable",
      "Practical",
      "Modest",
      "Helpful"
    ],
    "childTraitsNeg": [
      "Critical",
      "Worrying",
      "Fussy",
      "Reserved",
      "Perfectionist"
    ],
    "parentTraitsPos": [
      "Analytical",
      "Reliable",
      "Precise",
      "Helpful",
      "Modest"
    ],
    "parentTraitsNeg": [
      "Critical",
      "Worrying",
      "Perfectionistic",
      "Fussy",
      "Overly reserved"
    ]
  },
  "libra": {
    "id": "libra",
    "icon": "./img/libra.png",
    "element": "air",
    "quality": "cardinal",
    "rulingPlanet": "Venus",
    "birthStart": {
      "month": 9,
      "day": 24
    },
    "birthEnd": {
      "month": 10,
      "day": 23
    },
    "conceptionFrom": {
      "month": 12,
      "day": 17
    },
    "conceptionUntil": {
      "month": 1,
      "day": 22
    },
    "safeCoreFrom": {
      "month": 12,
      "day": 22
    },
    "safeCoreUntil": {
      "month": 1,
      "day": 17
    },
    "childCompat": [
      "gemini",
      "aquarius",
      "leo"
    ],
    "parentCompat": [
      "gemini",
      "aquarius",
      "leo"
    ],
    "childTraitsPos": [
      "Diplomatic",
      "Charming",
      "Fair-minded",
      "Sociable",
      "Artistic"
    ],
    "childTraitsNeg": [
      "Indecisive",
      "People-pleasing",
      "Superficial",
      "Manipulative",
      "Lazy"
    ],
    "parentTraitsPos": [
      "Diplomatic",
      "Charming",
      "Sociable",
      "Fair-minded",
      "Artistic"
    ],
    "parentTraitsNeg": [
      "Indecisive",
      "Superficial",
      "People-pleasing",
      "Avoidant",
      "Flirtatious"
    ]
  },
  "scorpio": {
    "id": "scorpio",
    "icon": "./img/scorpio.png",
    "element": "water",
    "quality": "fixed",
    "rulingPlanet": "Pluto",
    "birthStart": {
      "month": 10,
      "day": 24
    },
    "birthEnd": {
      "month": 11,
      "day": 22
    },
    "conceptionFrom": {
      "month": 1,
      "day": 16
    },
    "conceptionUntil": {
      "month": 2,
      "day": 21
    },
    "safeCoreFrom": {
      "month": 1,
      "day": 21
    },
    "safeCoreUntil": {
      "month": 2,
      "day": 16
    },
    "childCompat": [
      "cancer",
      "pisces",
      "capricorn"
    ],
    "parentCompat": [
      "pisces",
      "cancer",
      "capricorn"
    ],
    "childTraitsPos": [
      "Passionate",
      "Loyal",
      "Resourceful",
      "Determined",
      "Intuitive"
    ],
    "childTraitsNeg": [
      "Jealous",
      "Secretive",
      "Vengeful",
      "Controlling",
      "Suspicious"
    ],
    "parentTraitsPos": [
      "Passionate",
      "Resourceful",
      "Loyal",
      "Brave",
      "Determined"
    ],
    "parentTraitsNeg": [
      "Jealous",
      "Secretive",
      "Possessive",
      "Vengeful",
      "Manipulative"
    ]
  },
  "sagittarius": {
    "id": "sagittarius",
    "icon": "./img/sagittarius.png",
    "element": "fire",
    "quality": "mutable",
    "rulingPlanet": "Jupiter",
    "birthStart": {
      "month": 11,
      "day": 23
    },
    "birthEnd": {
      "month": 12,
      "day": 21
    },
    "conceptionFrom": {
      "month": 2,
      "day": 15
    },
    "conceptionUntil": {
      "month": 3,
      "day": 22
    },
    "safeCoreFrom": {
      "month": 2,
      "day": 20
    },
    "safeCoreUntil": {
      "month": 3,
      "day": 17
    },
    "childCompat": [
      "aries",
      "leo",
      "aquarius"
    ],
    "parentCompat": [
      "aries",
      "leo",
      "aquarius"
    ],
    "childTraitsPos": [
      "Optimistic",
      "Adventurous",
      "Honest",
      "Philosophical",
      "Enthusiastic"
    ],
    "childTraitsNeg": [
      "Tactless",
      "Restless",
      "Impatient",
      "Reckless",
      "Overconfident"
    ],
    "parentTraitsPos": [
      "Optimistic",
      "Adventurous",
      "Honest",
      "Independent",
      "Philosophical"
    ],
    "parentTraitsNeg": [
      "Impatient",
      "Tactless",
      "Restless",
      "Irresponsible",
      "Overconfident"
    ]
  },
  "capricorn": {
    "id": "capricorn",
    "icon": "./img/capricorn.png",
    "element": "earth",
    "quality": "cardinal",
    "rulingPlanet": "Saturn",
    "birthStart": {
      "month": 12,
      "day": 22
    },
    "birthEnd": {
      "month": 1,
      "day": 20
    },
    "conceptionFrom": {
      "month": 3,
      "day": 16
    },
    "conceptionUntil": {
      "month": 4,
      "day": 21
    },
    "safeCoreFrom": {
      "month": 3,
      "day": 21
    },
    "safeCoreUntil": {
      "month": 4,
      "day": 16
    },
    "childCompat": [
      "taurus",
      "virgo",
      "scorpio"
    ],
    "parentCompat": [
      "taurus",
      "virgo",
      "scorpio"
    ],
    "childTraitsPos": [
      "Ambitious",
      "Disciplined",
      "Responsible",
      "Patient",
      "Practical"
    ],
    "childTraitsNeg": [
      "Pessimistic",
      "Stubborn",
      "Cold",
      "Workaholic",
      "Status-obsessed"
    ],
    "parentTraitsPos": [
      "Disciplined",
      "Responsible",
      "Ambitious",
      "Practical",
      "Loyal"
    ],
    "parentTraitsNeg": [
      "Pessimistic",
      "Stubborn",
      "Cold",
      "Workaholic",
      "Condescending"
    ]
  },
  "aquarius": {
    "id": "aquarius",
    "icon": "./img/aquarius.png",
    "element": "air",
    "quality": "fixed",
    "rulingPlanet": "Uranus",
    "birthStart": {
      "month": 1,
      "day": 21
    },
    "birthEnd": {
      "month": 2,
      "day": 19
    },
    "conceptionFrom": {
      "month": 4,
      "day": 15
    },
    "conceptionUntil": {
      "month": 5,
      "day": 21
    },
    "safeCoreFrom": {
      "month": 4,
      "day": 20
    },
    "safeCoreUntil": {
      "month": 5,
      "day": 16
    },
    "childCompat": [
      "libra",
      "gemini",
      "sagittarius"
    ],
    "parentCompat": [
      "gemini",
      "libra",
      "sagittarius"
    ],
    "childTraitsPos": [
      "Innovative",
      "Independent",
      "Humanitarian",
      "Friendly",
      "Intellectual"
    ],
    "childTraitsNeg": [
      "Detached",
      "Rebellious",
      "Unpredictable",
      "Aloof",
      "Stubborn"
    ],
    "parentTraitsPos": [
      "Innovative",
      "Independent",
      "Humanitarian",
      "Intellectual",
      "Friendly"
    ],
    "parentTraitsNeg": [
      "Detached",
      "Unpredictable",
      "Aloof",
      "Rebellious",
      "Stubborn"
    ]
  },
  "pisces": {
    "id": "pisces",
    "icon": "./img/pisces.png",
    "element": "water",
    "quality": "mutable",
    "rulingPlanet": "Neptune",
    "birthStart": {
      "month": 2,
      "day": 20
    },
    "birthEnd": {
      "month": 3,
      "day": 20
    },
    "conceptionFrom": {
      "month": 5,
      "day": 15
    },
    "conceptionUntil": {
      "month": 6,
      "day": 19
    },
    "safeCoreFrom": {
      "month": 5,
      "day": 20
    },
    "safeCoreUntil": {
      "month": 6,
      "day": 14
    },
    "childCompat": [
      "cancer",
      "scorpio",
      "taurus"
    ],
    "parentCompat": [
      "cancer",
      "scorpio",
      "taurus"
    ],
    "childTraitsPos": [
      "Compassionate",
      "Imaginative",
      "Adaptable",
      "Intuitive",
      "Artistic"
    ],
    "childTraitsNeg": [
      "Escapist",
      "Oversensitive",
      "Indecisive",
      "Gullible",
      "Self-pitying"
    ],
    "parentTraitsPos": [
      "Compassionate",
      "Imaginative",
      "Intuitive",
      "Adaptable",
      "Artistic"
    ],
    "parentTraitsNeg": [
      "Escapist",
      "Oversensitive",
      "Indecisive",
      "Weak-willed",
      "Pessimistic"
    ]
  }
};

window.SUNSIGNS.getSignCopy = function (lang, signId) {
  var all = window.SUNSIGNS.SIGNS_BY_LANG || {};
  var dict = all[lang] || all.en || {};
  return dict[signId] || (all.en && all.en[signId]) || {};
};

window.SUNSIGNS.getElementPairingType = function (signA, signB) {
  var SIGNS = window.SUNSIGNS.SIGNS;
  var a = SIGNS[signA];
  var b = SIGNS[signB];
  if (!a || !b) return 'growth';
  if (signA === signB) return 'harmony';
  if (a.childCompat.indexOf(signB) !== -1 || b.parentCompat.indexOf(signA) !== -1) {
    return 'harmony';
  }
  var aYang = a.element === 'fire' || a.element === 'air';
  var bYang = b.element === 'fire' || b.element === 'air';
  var aYin = a.element === 'earth' || a.element === 'water';
  var bYin = b.element === 'earth' || b.element === 'water';
  return (aYang && bYang) || (aYin && bYin) ? 'balance' : 'growth';
};
