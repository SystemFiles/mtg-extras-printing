const COLLECTION_URL = "https://api.scryfall.com/cards/collection";
const BATCH_SIZE = 75;
const BATCH_DELAY_MS = 100;

export async function fetchCardsByName(names, options = {}) {
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const sleep = options.sleep ?? delay;
  const unique = uniqueNames(names);
  const found = [];
  const notFound = [];

  for (let index = 0; index < unique.length; index += BATCH_SIZE) {
    if (index > 0) await sleep(BATCH_DELAY_MS);
    const chunk = unique.slice(index, index + BATCH_SIZE);
    const response = await fetchImpl(COLLECTION_URL, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        identifiers: chunk.map((name) => ({ name })),
      }),
    });
    if (!response.ok) {
      throw new Error(`Scryfall request failed (${response.status})`);
    }
    const body = await response.json();
    found.push(...(body.data ?? []));
    for (const miss of body.not_found ?? []) {
      if (miss.name) notFound.push(miss.name);
    }
  }

  return { cards: orderCards(unique, found), notFound };
}

function uniqueNames(names) {
  const unique = [];
  const seen = new Set();
  for (const name of names) {
    const key = name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(name);
  }
  return unique;
}

function orderCards(names, cards) {
  const byName = new Map(cards.map((card) => [card.name.toLowerCase(), card]));
  return names.map((name) => byName.get(name.toLowerCase())).filter(Boolean);
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
