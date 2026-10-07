const QUANTITY_LINE = /^(?:SB:\s*)?(\d+)\s*x?\s+(.+)$/i;
const STAR_TAGS = /\s+\*[^*]+\*/g;
const HASH_TAG = /\s+#\S.*$/;
const SET_SUFFIX = /\s+\([A-Z0-9]{2,10}\)\s+\S+\s*$/i;

export function parseDecklist(text) {
  const entries = [];
  for (const rawLine of String(text).split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) continue;
    const match = line.match(QUANTITY_LINE);
    if (!match) continue;
    const name = cleanCardName(match[2]);
    if (!name) continue;
    entries.push({ quantity: Number(match[1]), name });
  }
  return entries;
}

function cleanCardName(rawName) {
  return rawName
    .replace(STAR_TAGS, "")
    .replace(HASH_TAG, "")
    .replace(SET_SUFFIX, "")
    .trim();
}
