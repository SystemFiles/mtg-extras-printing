const CREATES_TOKEN = /\b(?:create|creates|creating)\b[\s\S]{0,200}\btokens?\b/i;
const TOKEN_KEYWORD = /\b(?:incubate|investigate|amass|populate)\b/i;

export function createsToken(card) {
  const text = oracleText(card);
  return CREATES_TOKEN.test(text) || TOKEN_KEYWORD.test(text);
}

export function oracleText(card) {
  const parts = [];
  if (card.oracle_text) parts.push(card.oracle_text);
  for (const face of card.card_faces ?? []) {
    if (face.oracle_text) parts.push(face.oracle_text);
  }
  return parts.join("\n");
}
