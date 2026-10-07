# mtg-extras-printing

Chrome extension that reads a decklist, asks [Scryfall](https://scryfall.com/docs/api/cards) which tokens those cards create, and copies a quantity list for [The Magician Printer](https://themagicianprinter.com/).

Scryfall’s collection endpoint returns each card with `all_parts`. A part with `component: "token"` and a type line containing `Token` is a printable token. The extension keeps a token only when that card’s oracle text actually creates one (`create … token`, or incubate / investigate / amass / populate). That drops face-down stand-ins such as Manifest, and it drops emblems.

Each distinct token name starts at quantity 1, in the order the deck first creates it. The copied lines look like:

```
1 Treasure
1 Copy
1 Incubator // Phyrexian
```

## Install

1. Clone this repo.
2. Open `chrome://extensions`.
3. Turn on Developer mode.
4. Choose Load unpacked and select the `extension` folder.

No build step. Click the toolbar icon. A tab opens.

Paste a list in any of these shapes:

```
1x Academy Ruins
21x Island
1 An Offer You Can't Refuse (SNC) 51
```

Find tokens, set quantities with − / + or the number field, then Copy to clipboard and paste it into the printer.
