// Build cards by bit positions using 0-based IDs.
export function makeDeck(fruitList) {
  // id: 0..N-1
  const list = fruitList.map((f, i) => ({ ...f, id: i }));

  // number of cards needed
  const n = list.length <= 1 ? 1 : Math.ceil(Math.log2(list.length));

  const deck = Array.from({ length: n }, (_, bit) => ({
    bit,
    items: list.filter(f => (f.id & (1 << bit)) !== 0),
  }));

  return deck;
}

// yesBits: array of bit indexes where the user said "Yes"
export function decodeSelection(yesBits, fruitList) {
  const id = yesBits.reduce((acc, bit) => acc | (1 << bit), 0); // 0..N-1
  if (id < 0 || id >= fruitList.length) return null;
  return fruitList[id]; // returns the {name, emoji} at that index
}
