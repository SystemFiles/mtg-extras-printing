import assert from "node:assert/strict";
import test from "node:test";
import { fetchCardsByName } from "../extension/lib/scryfall.js";

function jsonResponse(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

test("loads cards in deck order across collection batches", async () => {
  const names = Array.from({ length: 76 }, (_, index) => `Card ${index + 1}`);
  const calls = [];
  const sleeps = [];

  const fetchImpl = async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push({ url, names: body.identifiers.map((identifier) => identifier.name) });
    const data = body.identifiers
      .map((identifier) => ({ id: identifier.name, name: identifier.name, oracle_text: "" }))
      .reverse();
    return jsonResponse({ object: "list", data, not_found: [] });
  };

  const result = await fetchCardsByName(names, {
    fetchImpl,
    sleep: async (ms) => {
      sleeps.push(ms);
    },
  });

  assert.equal(calls.length, 2);
  assert.equal(calls[0].names.length, 75);
  assert.deepEqual(calls[1].names, ["Card 76"]);
  assert.deepEqual(sleeps, [100]);
  assert.deepEqual(
    result.cards.map((card) => card.name),
    names,
  );
  assert.equal(calls[0].url, "https://api.scryfall.com/cards/collection");
});

test("reports cards Scryfall could not find and skips duplicate names", async () => {
  const fetchImpl = async (_url, init) => {
    const body = JSON.parse(init.body);
    assert.deepEqual(
      body.identifiers.map((identifier) => identifier.name),
      ["Pongify", "Missing Card"],
    );
    return jsonResponse({
      data: [{ id: "pongify", name: "Pongify" }],
      not_found: [{ name: "Missing Card" }],
    });
  };

  const result = await fetchCardsByName(["Pongify", "pongify", "Missing Card"], {
    fetchImpl,
    sleep: async () => {},
  });

  assert.deepEqual(
    result.cards.map((card) => card.name),
    ["Pongify"],
  );
  assert.deepEqual(result.notFound, ["Missing Card"]);
});

test("raises when Scryfall rejects the request", async () => {
  const fetchImpl = async () => jsonResponse({}, 429);
  await assert.rejects(
    () => fetchCardsByName(["Sol Ring"], { fetchImpl, sleep: async () => {} }),
    /429/,
  );
});
