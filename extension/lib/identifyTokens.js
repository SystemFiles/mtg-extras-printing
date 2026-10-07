import { parseDecklist } from "./parseDecklist.js";
import { initialQuantities } from "./tokenList.js";
import { tokensFromCards } from "./tokens.js";

export async function identifyTokens(decklist, fetchCardsByName) {
  const names = parseDecklist(decklist).map((entry) => entry.name);
  const { cards, notFound } = await fetchCardsByName(names);
  return {
    tokens: initialQuantities(tokensFromCards(cards)),
    notFound,
  };
}
