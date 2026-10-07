import assert from "node:assert/strict";
import test from "node:test";
import { formatTokenList, initialQuantities, withQuantity } from "../extension/lib/tokenList.js";

test("starts every token at one and copies quantity plus the Scryfall name", () => {
  const tokens = initialQuantities([
    { name: "Treasure", sources: ["An Offer You Can't Refuse"] },
    { name: "Incubator // Phyrexian", sources: ["Chrome Host Seedshark"] },
  ]);

  assert.equal(
    formatTokenList(tokens),
    "1 Treasure\n1 Incubator // Phyrexian",
  );
});

test("changes quantity from plus, minus, and direct input, and omits zeroes", () => {
  let tokens = initialQuantities([
    { name: "Treasure", sources: [] },
    { name: "Map", sources: [] },
  ]);
  tokens = withQuantity(tokens, "Treasure", 1 + 2);
  tokens = withQuantity(tokens, "Map", 0);
  tokens = withQuantity(tokens, "Treasure", "4");

  assert.equal(formatTokenList(tokens), "4 Treasure");
});

test("rejects blank and negative quantities", () => {
  let tokens = initialQuantities([{ name: "Clue", sources: [] }]);
  tokens = withQuantity(tokens, "Clue", "");
  assert.equal(formatTokenList(tokens), "");
  tokens = withQuantity(tokens, "Clue", -3);
  assert.equal(tokens[0].quantity, 0);
});
