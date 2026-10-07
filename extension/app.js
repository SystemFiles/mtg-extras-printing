import { identifyTokens } from "./lib/identifyTokens.js";
import { fetchCardsByName } from "./lib/scryfall.js";
import { formatTokenList, withQuantity } from "./lib/tokenList.js";

const decklist = document.querySelector("#decklist");
const findButton = document.querySelector("#find");
const copyButton = document.querySelector("#copy");
const status = document.querySelector("#status");
const list = document.querySelector("#tokens");
const preview = document.querySelector("#preview");

let tokens = [];

findButton.addEventListener("click", async () => {
  findButton.disabled = true;
  status.textContent = "Looking up cards on Scryfall…";
  list.replaceChildren();
  preview.textContent = "";
  copyButton.disabled = true;
  try {
    const result = await identifyTokens(decklist.value, fetchCardsByName);
    tokens = result.tokens;
    render(result.notFound);
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : "Lookup failed.";
  } finally {
    findButton.disabled = false;
  }
});

copyButton.addEventListener("click", async () => {
  const text = formatTokenList(tokens);
  const copied = await writeClipboard(text);
  status.textContent = copied ? "Copied to clipboard." : "Clipboard blocked. Select the list and copy it.";
});

function render(notFound) {
  list.replaceChildren();
  if (tokens.length === 0) {
    status.textContent = notFound.length
      ? `Scryfall did not find: ${notFound.join(", ")}`
      : "No tokens found.";
    preview.textContent = "";
    copyButton.disabled = true;
    return;
  }

  status.textContent = notFound.length ? `Not found: ${notFound.join(", ")}` : "";
  for (const token of tokens) list.append(tokenRow(token));
  refreshPreview();
}

function tokenRow(token) {
  const item = document.createElement("li");
  item.dataset.token = token.name;

  const minus = document.createElement("button");
  minus.type = "button";
  minus.textContent = "−";
  minus.setAttribute("aria-label", `Decrease ${token.name}`);

  const plus = document.createElement("button");
  plus.type = "button";
  plus.textContent = "+";
  plus.setAttribute("aria-label", `Increase ${token.name}`);

  const input = document.createElement("input");
  input.type = "text";
  input.inputMode = "numeric";
  input.value = String(token.quantity);
  input.setAttribute("aria-label", `${token.name} quantity`);

  minus.addEventListener("click", () => {
    const current = Number.parseInt(input.value, 10);
    setTokenQuantity(token.name, (Number.isFinite(current) ? current : 0) - 1, input, true);
  });
  plus.addEventListener("click", () => {
    const current = Number.parseInt(input.value, 10);
    setTokenQuantity(token.name, (Number.isFinite(current) ? current : 0) + 1, input, true);
  });
  input.addEventListener("input", () => {
    if (input.value.trim() === "") return;
    setTokenQuantity(token.name, input.value, input, false);
  });
  input.addEventListener("blur", () => {
    setTokenQuantity(token.name, input.value.trim() === "" ? 0 : input.value, input, true);
  });

  const controls = document.createElement("div");
  controls.className = "controls";
  controls.append(minus, input, plus);

  const name = document.createElement("span");
  name.className = "name";
  name.textContent = token.name;

  const sources = document.createElement("span");
  sources.className = "sources";
  sources.textContent = token.sources.join(", ");

  const text = document.createElement("div");
  text.className = "token-text";
  text.append(name, sources);

  item.append(controls, text);
  return item;
}

function setTokenQuantity(name, quantity, input, rewrite) {
  tokens = withQuantity(tokens, name, quantity);
  if (rewrite) {
    const updated = tokens.find((token) => token.name === name);
    input.value = String(updated.quantity);
  }
  refreshPreview();
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    document.body.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
    field.remove();
    return copied;
  }
}

function refreshPreview() {
  const text = formatTokenList(tokens);
  preview.textContent = text;
  copyButton.disabled = text.length === 0;
}
