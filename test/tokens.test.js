import assert from "node:assert/strict";
import test from "node:test";
import { tokensFromCards } from "../extension/lib/tokens.js";

function card(name, oracle, parts) {
  return {
    id: `card-${name}`,
    name,
    oracle_text: oracle,
    all_parts: parts,
  };
}

function token(name, typeLine = "Token Artifact — Treasure") {
  return { id: `token-${name}`, component: "token", name, type_line: typeLine };
}

test("collects created tokens in first-seen order and ignores deck duplicates", () => {
  const cards = [
    card("An Offer You Can't Refuse", "Its controller creates a Treasure token.", [
      token("Treasure"),
    ]),
    card("Pongify", "Its controller creates a 3/3 green Ape creature token.", [
      token("Ape", "Token Creature — Ape"),
    ]),
    card("Second Offer", "Create a Treasure token.", [token("Treasure")]),
  ];

  assert.deepEqual(tokensFromCards(cards), [
    { name: "Treasure", sources: ["An Offer You Can't Refuse", "Second Offer"] },
    { name: "Ape", sources: ["Pongify"] },
  ]);
});

test("drops manifest markers and emblems", () => {
  const cards = [
    card("Reality Shift", "Its controller manifests the top card of their library.", [
      token("Manifest", "Token"),
    ]),
    card(
      "Tezzeret, Betrayer of Flesh",
      "You get an emblem with \"Whenever an artifact you control becomes tapped, draw a card.\"",
      [token("Tezzeret, Betrayer of Flesh Emblem", "Emblem — Tezzeret")],
    ),
    card("Artificer Class", "Create a token that's a copy of target artifact you control.", [
      token("Copy", "Token"),
    ]),
  ];

  assert.deepEqual(tokensFromCards(cards), [
    { name: "Copy", sources: ["Artificer Class"] },
  ]);
});

test("keeps a token when the only creation text is a keyword reminder would normally carry", () => {
  const cards = [
    card("Chrome Host Seedshark", "Whenever you cast a noncreature spell, incubate X.", [
      token("Incubator // Phyrexian", "Token Artifact — Incubator // Token Creature — Phyrexian"),
    ]),
  ];

  assert.deepEqual(tokensFromCards(cards).map((entry) => entry.name), [
    "Incubator // Phyrexian",
  ]);
});

test("ignores related tokens on cards that do not create tokens", () => {
  const cards = [
    card("Sol Ring", "{T}: Add {C}.", [token("Treasure")]),
  ];
  assert.deepEqual(tokensFromCards(cards), []);
});

test("reads token creation off the back face of a double-faced card", () => {
  const cards = [
    {
      id: "dfc",
      name: "Front // Back",
      card_faces: [
        { oracle_text: "Draw a card." },
        { oracle_text: "Create a 1/1 colorless Thopter artifact creature token with flying." },
      ],
      all_parts: [token("Thopter", "Token Artifact Creature — Thopter")],
    },
  ];
  assert.deepEqual(tokensFromCards(cards).map((entry) => entry.name), ["Thopter"]);
});

test("drops an emblem printed beside a real token", () => {
  const cards = [
    card("Teyo, the Shieldmage", "Create a Treasure token. You get an emblem with hexproof.", [
      token("Treasure"),
      token("Teyo, the Shieldmage Emblem", "Emblem — Teyo"),
    ]),
  ];
  assert.deepEqual(tokensFromCards(cards).map((entry) => entry.name), ["Treasure"]);
});

test("keeps a created token when the related card has no type line", () => {
  const cards = [
    card("Chrome Host Seedshark", "Whenever you cast a noncreature spell, incubate X.", [
      { id: "incubator", component: "token", name: "Incubator // Phyrexian", type_line: "" },
    ]),
  ];
  assert.deepEqual(tokensFromCards(cards).map((entry) => entry.name), ["Incubator // Phyrexian"]);
});

test("skips checklist cards", () => {
  const cards = [
    card("Mirrorworks", "Create a token that's a copy of that artifact.", [
      token("Copy", "Token"),
      token("Double-Faced Checklist", "Token"),
    ]),
  ];
  assert.deepEqual(tokensFromCards(cards).map((entry) => entry.name), ["Copy"]);
});
