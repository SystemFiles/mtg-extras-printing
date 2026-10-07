const MAX_QUANTITY = 999;

export function initialQuantities(tokens) {
  return tokens.map((token) => ({
    name: token.name,
    quantity: 1,
    sources: [...token.sources],
  }));
}

export function withQuantity(tokens, name, quantity) {
  const next = clampQuantity(quantity);
  return tokens.map((token) => (token.name === name ? { ...token, quantity: next } : token));
}

export function formatTokenList(tokens) {
  return tokens
    .filter((token) => token.quantity > 0)
    .map((token) => `${token.quantity} ${token.name}`)
    .join("\n");
}

export function clampQuantity(value) {
  const parsed = Number.parseInt(String(value), 10);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(MAX_QUANTITY, Math.max(0, parsed));
}
