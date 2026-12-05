// Edit this file to change your inventory.
// To use a photo: put it in the images folder and set  image: "images/yourphoto.jpg"
const COLLECTIONS = {
  altar: { name: "Altar & Ritual", icon: '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M32.0 60.0 L15.5 9.3 L58.6 40.7 L5.4 40.7 L48.5 9.3 Z"/></svg>' },
  candles: { name: "Black Candles", icon: '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5C22 18 28 26 32 26S42 18 32 5ZM24 30H40V58H24ZM16 58H48"/></svg>' },
  divination: { name: "Divination", icon: '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true"><path d="M4 32Q32 4 60 32Q32 60 4 32Z"/><circle cx="32" cy="32" r="9"/></svg>' },
  bones: { name: "Skulls & Bones", icon: '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6C16 6 10 18 12 32L20 40V54H44V40L52 32C54 18 48 6 32 6ZM28 54V46M36 54V46"/><circle cx="23" cy="29" r="5"/><circle cx="41" cy="29" r="5"/></svg>' },
  idols: { name: "Idols & Effigies", icon: '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 6Q10 26 24 26M54 6Q54 26 40 26M24 26H40L36 46L32 52L28 46ZM18 58H46"/></svg>' }
};
// SAMPLE items and prices. Replace with your real stock.
const PRODUCTS = [
  { id: 1, collection: "altar", name: "Pentacle Altar Cloth", price: 26, image: "", text: "Sample description: a black cloth printed with a pentacle." },
  { id: 2, collection: "altar", name: "Iron Ritual Chalice", price: 38, image: "", text: "Sample description: a dark metal goblet for the altar." },
  { id: 3, collection: "candles", name: "Black Taper Set", price: 24, image: "", text: "Sample description: a set of black taper candles." },
  { id: 4, collection: "candles", name: "Blood Moon Pillar", price: 19, image: "", text: "Sample description: a deep red pillar candle." },
  { id: 5, collection: "divination", name: "Midnight Tarot Deck", price: 29, image: "", text: "Sample description: a tarot deck with black-edged cards." },
  { id: 6, collection: "divination", name: "Obsidian Scrying Mirror", price: 44, image: "", text: "Sample description: a polished black mirror on a stand." },
  { id: 7, collection: "bones", name: "Raven-Crowned Skull", price: 39, image: "", text: "Sample description: a resin skull with a perched raven." },
  { id: 8, collection: "bones", name: "Replica Ram Skull", price: 62, image: "", text: "Sample description: a resin replica of a horned ram skull." },
  { id: 9, collection: "idols", name: "Horned Idol Statue", price: 56, image: "", text: "Sample description: a seated horned figure in aged bronze finish." },
  { id: 10, collection: "idols", name: "Bound Spirit Effigy", price: 27, image: "", text: "Sample description: a cord-wrapped cloth effigy." }
];
