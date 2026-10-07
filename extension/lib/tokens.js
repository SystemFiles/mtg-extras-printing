import { createsToken } from "./oracle.js";

export function tokensFromCards(cards) {
  const tokens = [];
  const indexByName = new Map();

  for (const card of cards) {
    if (!createsToken(card)) continue;
    for (const part of card.all_parts ?? []) {
      if (!isDeckToken(part, card)) continue;
      const existing = indexByName.get(part.name);
      if (existing === undefined) {
        indexByName.set(part.name, tokens.length);
        tokens.push({ name: part.name, sources: [card.name] });
        continue;
      }
      const sources = tokens[existing].sources;
      if (!sources.includes(card.name)) sources.push(card.name);
    }
  }

  return tokens;
}

function isDeckToken(part, card) {
  if (part.component !== "token") return false;
  if (part.id && part.id === card.id) return false;
  if (part.name === card.name) return false;
  if (/checklist/i.test(part.name)) return false;
  if (isEmblem(part)) return false;
  const typeLine = part.type_line ?? "";
  if (!typeLine) return true;
  return /\bToken\b/.test(typeLine);
}

function isEmblem(part) {
  return /\bEmblem\b/.test(part.type_line ?? "") || /\bEmblem$/i.test(part.name);
}
