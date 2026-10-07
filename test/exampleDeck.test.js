import assert from "node:assert/strict";
import test from "node:test";
import { identifyTokens } from "../extension/lib/identifyTokens.js";
import { fetchCardsByName } from "../extension/lib/scryfall.js";
import { formatTokenList } from "../extension/lib/tokenList.js";
import { parseDecklist } from "../extension/lib/parseDecklist.js";
import { EXAMPLE_DECKLIST, EXPECTED_TOKEN_LIST, cardsByName } from "./support/exampleDeck.js";

test("the example deck parses every pasted line", () => {
  const entries = parseDecklist(EXAMPLE_DECKLIST);
  assert.equal(entries.length, 82);
  assert.equal(entries[0].name, "Academy Ruins");
  assert.equal(entries.find((entry) => entry.name === "Island").quantity, 21);
  assert.equal(entries.at(-1).name, "Worldwalker Helm");
});

test("the example deck starts as one of each token the cards create", async () => {
  const names = parseDecklist(EXAMPLE_DECKLIST).map((entry) => entry.name);
  const library = cardsByName(names);
  const fetchImpl = async (_url, init) => {
    const requested = JSON.parse(init.body).identifiers.map((identifier) => identifier.name);
    const data = requested.map((name) => library.get(name)).reverse();
    return {
      ok: true,
      status: 200,
      json: async () => ({ data, not_found: [] }),
    };
  };

  const result = await identifyTokens(EXAMPLE_DECKLIST, (requested) =>
    fetchCardsByName(requested, { fetchImpl, sleep: async () => {} }),
  );

  assert.deepEqual(result.notFound, []);
  assert.equal(formatTokenList(result.tokens), EXPECTED_TOKEN_LIST);
});
