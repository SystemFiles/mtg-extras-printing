export const EXAMPLE_DECKLIST = `1x Academy Ruins
1x An Offer You Can't Refuse
1x Arcane Denial
1x Arcane Signet
1x Archway of Innovation
1x Artificer Class
1x Bident of Thassa
1x Blightsteel Colossus
1x Brainstorm
1x Buried Ruin
1x Chrome Host Seedshark
1x Clan Crafter
1x Counterspell
1x Cyberdrive Awakener
1x Cyclonic Rift
1x Darksteel Citadel
1x Darksteel Forge
1x Dramatic Reversal
1x Efficient Construction
1x Emry, Lurker of the Loch
1x Etherium Sculptor
1x Fabricate
1x Fierce Guardianship
1x Fomori Vault
1x Force of Negation
1x Forensic Gadgeteer
1x High Tide
1x Howling Mine
1x Inspiring Statuary
1x Inventors' Fair
21x Island
1x Isochron Scepter
1x Journeyer's Kite
1x Karn, Legacy Reforged
1x Liberator, Urza's Battlethopter
1x Lightning Greaves
1x Mana Drain
1x Manifold Key
1x Master Transmuter
1x Metallurgic Summonings
1x Minamo, School at Water's Edge
1x Mirrodin Besieged
1x Mirrorworks
1x Myriad Landscape
1x Mystic Forge
1x Mystic Remora
1x Mystic Sanctuary
1x Mystical Tutor
1x Negate
1x Padeem, Consul of Innovation
1x Pongify
1x Rapid Hybridization
1x Reality Shift
1x Reliquary Tower
1x Resculpt
1x Reshape
1x Rhystic Study
1x Riddlesmith
1x Sai, Master Thopterist
1x Sapphire Medallion
1x Seat of the Synod
1x Shimmer Myr
1x Simulacrum Synthesizer
1x Sol Ring
1x Spellbook
1x Swiftfoot Boots
1x Tezzeret the Seeker
1x Tezzeret, Betrayer of Flesh
1x The Millennium Calendar
1x Thought Vessel
1x Thousand-Year Elixir
1x Trail of Evidence
1x Trinket Mage
1x Trophy Mage
1x Unwinding Clock
1x Urza, Lord High Artificer
1x Urza's Saga
1x Vedalken Archmage
1x Voltaic Key
1x War Room
1x Whir of Invention
1x Worldwalker Helm
`;

export const EXPECTED_TOKEN_LIST = `1 Treasure
1 Copy
1 Incubator // Phyrexian
1 Thopter
1 Clue
1 Construct
1 Myr
1 Ape
1 Frog Lizard
1 Elemental
1 Map`;

const TYPE_LINES = {
  Treasure: "Token Artifact — Treasure",
  Copy: "Token",
  "Incubator // Phyrexian": "Token Artifact — Incubator // Token Creature — Phyrexian",
  Thopter: "Token Artifact Creature — Thopter",
  Clue: "Token Artifact — Clue",
  Construct: "Token Artifact Creature — Construct",
  Myr: "Token Artifact Creature — Myr",
  Ape: "Token Creature — Ape",
  "Frog Lizard": "Token Creature — Frog Lizard",
  Elemental: "Token Creature — Elemental",
  Map: "Token Artifact — Map",
  Manifest: "Token",
  "Tezzeret, Betrayer of Flesh Emblem": "Emblem — Tezzeret",
};

const PRODUCERS = {
  "An Offer You Can't Refuse": {
    oracle:
      "Counter target noncreature spell. Its controller creates a Treasure token. Then you create a Treasure token.",
    tokens: ["Treasure"],
  },
  "Artificer Class": {
    oracle: "At the beginning of your end step, create a token that's a copy of target artifact you control.",
    tokens: ["Copy"],
  },
  "Chrome Host Seedshark": {
    oracle: "Whenever you cast a noncreature spell, incubate X, where X is that spell's mana value.",
    tokens: ["Incubator // Phyrexian"],
  },
  "Efficient Construction": {
    oracle:
      "Whenever an artifact you control enters, you may pay {U}. If you do, create a 1/1 colorless Thopter artifact creature token with flying.",
    tokens: ["Thopter"],
  },
  "Forensic Gadgeteer": {
    oracle: "Whenever you cast an artifact spell, investigate.",
    tokens: ["Clue"],
  },
  "Metallurgic Summonings": {
    oracle:
      "Whenever you cast an instant or sorcery spell, create an X/X colorless Construct artifact creature token, where X is that spell's mana value.",
    tokens: ["Construct"],
  },
  "Mirrodin Besieged": {
    oracle: "At the beginning of your end step, create a 1/1 colorless Myr artifact creature token.",
    tokens: ["Myr"],
  },
  Mirrorworks: {
    oracle:
      "Whenever another nontoken artifact you control enters, you may pay {2}. If you do, create a token that's a copy of that artifact.",
    tokens: ["Copy"],
  },
  Pongify: {
    oracle: "Destroy target creature. It can't be regenerated. Its controller creates a 3/3 green Ape creature token.",
    tokens: ["Ape"],
  },
  "Rapid Hybridization": {
    oracle:
      "Destroy target creature. It can't be regenerated. Its controller creates a 3/3 green Frog Lizard creature token.",
    tokens: ["Frog Lizard"],
  },
  "Reality Shift": {
    oracle: "Exile target creature. Its controller manifests the top card of their library.",
    tokens: ["Manifest"],
  },
  Resculpt: {
    oracle:
      "Exile target artifact or creature. Its controller creates a 4/4 blue and red Elemental creature token.",
    tokens: ["Elemental"],
  },
  "Sai, Master Thopterist": {
    oracle: "Whenever you cast an artifact spell, create a 1/1 colorless Thopter artifact creature token with flying.",
    tokens: ["Thopter"],
  },
  "Simulacrum Synthesizer": {
    oracle: "Create a token that's a copy of that artifact.",
    tokens: ["Copy"],
  },
  "Trail of Evidence": {
    oracle: "Whenever you cast an instant or sorcery spell, investigate.",
    tokens: ["Clue"],
  },
  "Tezzeret, Betrayer of Flesh": {
    oracle:
      '−6: You get an emblem with "Whenever an artifact you control becomes tapped, draw a card."',
    tokens: ["Tezzeret, Betrayer of Flesh Emblem"],
  },
  "Urza, Lord High Artificer": {
    oracle:
      'Whenever you cast an artifact spell, create a 0/0 colorless Construct artifact creature token with "This creature gets +1/+1 for each artifact you control."',
    tokens: ["Construct"],
  },
  "Worldwalker Helm": {
    oracle:
      "If you would create one or more artifact tokens, instead create those tokens plus an additional Map token. {1}{U}, {T}: Create a token that's a copy of target artifact token you control.",
    tokens: ["Map", "Copy"],
  },
};

function slug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function cardFor(name) {
  const spec = PRODUCERS[name];
  const card = {
    id: `card-${slug(name)}`,
    name,
    oracle_text: spec?.oracle ?? "",
  };
  if (!spec) return card;
  card.all_parts = spec.tokens.map((tokenName) => ({
    id: `token-${slug(tokenName)}`,
    component: "token",
    name: tokenName,
    type_line: TYPE_LINES[tokenName],
  }));
  return card;
}

export function cardsByName(names) {
  return new Map(names.map((name) => [name, cardFor(name)]));
}
