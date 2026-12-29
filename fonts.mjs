// Distributed Font Mesh Loader (ESM - Browser / Vite / React / WebView)
export const PRIMARY_FAMILY = "Circular Sp UI v3 T";
export const FONT_REGISTRY = [
  {
    "slug": "circular-sp-ui-v3-t-book-450-normal",
    "family": "Circular Sp UI v3 T",
    "subfamily": "Book",
    "weight": 450,
    "style": "normal",
    "url": "fonts/circular-sp-ui-v3-t-book-450-normal.254344e4db.woff2",
    "sri": "sha384-zGTUjwxGzsmzvHjMTSYBBZ9EShEKoeu2X4HNcfsM0bAbfugj275R9MqB50KEq6uU",
    "hasTnum": true,
    "features": [
      "aalt",
      "calt",
      "case",
      "cpsp",
      "dnom",
      "frac",
      "kern",
      "liga",
      "locl",
      "nalt",
      "numr",
      "ordn",
      "salt",
      "sinf",
      "ss01",
      "ss02",
      "ss03",
      "ss04",
      "ss05",
      "ss06",
      "ss07",
      "subs",
      "sups",
      "tnum"
    ],
    "pua": [
      {
        "codepoint": "U+E000",
        "symbolId": "circular-sp-ui-v3-t-book-450-normal-ue000",
        "glyphName": "uniE000"
      },
      {
        "codepoint": "U+E002",
        "symbolId": "circular-sp-ui-v3-t-book-450-normal-ue002",
        "glyphName": "uniE002"
      },
      {
        "codepoint": "U+F6C3",
        "symbolId": "circular-sp-ui-v3-t-book-450-normal-uf6c3",
        "glyphName": "commaaccent"
      }
    ]
  }
];

export async function loadDistributedFonts(baseUrl = '.') {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const loaded = [];
  for (const entry of FONT_REGISTRY) {
    const srcUrl = `${cleanBase}/${entry.url}`;
    const face = new FontFace(entry.family, `url(${srcUrl}) format('woff2')`, {
      weight: String(entry.weight),
      style: entry.style,
      display: 'swap',
    });
    await face.load();
    document.fonts.add(face);
    loaded.push(entry.slug);
  }
  document.documentElement.style.setProperty('--font-ui-primary', `'${PRIMARY_FAMILY}', system-ui, sans-serif`);
  return loaded;
}
