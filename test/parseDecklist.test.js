import assert from "node:assert/strict";
import test from "node:test";
import { parseDecklist } from "../extension/lib/parseDecklist.js";

test("reads quantity and name from x-prefixed lines", () => {
  assert.deepEqual(parseDecklist("1x Academy Ruins\n21x Island\n"), [
    { quantity: 1, name: "Academy Ruins" },
    { quantity: 21, name: "Island" },
  ]);
});

test("reads Arena lines and strips set, collector number, and tags", () => {
  const parsed = parseDecklist(
    "1 An Offer You Can't Refuse (SNC) 51\n1 Sol Ring (C21) 263 *F*\n1 Emry, Lurker of the Loch (ELD) 43 *CMDR*\n",
  );
  assert.deepEqual(parsed, [
    { quantity: 1, name: "An Offer You Can't Refuse" },
    { quantity: 1, name: "Sol Ring" },
    { quantity: 1, name: "Emry, Lurker of the Loch" },
  ]);
});

test("keeps split card names and apostrophes", () => {
  const parsed = parseDecklist("1x Fire // Ice (MH2) 123\n1x Inventors' Fair\n1x Urza's Saga\n");
  assert.deepEqual(
    parsed.map((entry) => entry.name),
    ["Fire // Ice", "Inventors' Fair", "Urza's Saga"],
  );
});

test("ignores blanks, comments, and section headers", () => {
  const parsed = parseDecklist("# comment\n\nDeck\n// note\n1x Pongify\nSideboard\nSB: 2x Resculpt\n");
  assert.deepEqual(parsed, [
    { quantity: 1, name: "Pongify" },
    { quantity: 2, name: "Resculpt" },
  ]);
});

test("accepts Windows newlines and a spaced x", () => {
  assert.deepEqual(parseDecklist("4 x Rapid Hybridization\r\n"), [
    { quantity: 4, name: "Rapid Hybridization" },
  ]);
});
