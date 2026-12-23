// Where a card sits on the board, as [column, row], for each board width.
// Cells without a card stay empty. Phones ignore this and stack the cards in list order.
interface Place {
  four: [number, number]; // 4 x 2, laptop
  three: [number, number]; // 3 x 2, small laptop or landscape tablet
  two: [number, number]; // 2 x 3, portrait tablet
}

export interface Card {
  id: 'pivd' | 'dodin' | 'nescio' | 'linkedin';
  link?: { url: string; label: string }; // makes the whole card a link
  place: Place;
}

export const contact = {
  email: 'gijs@pivd.eu',
  kvk: '93686625',
  vat: 'NL005036484B11',
};

export const cards: Card[] = [
  { id: 'pivd', place: { four: [1, 1], three: [1, 1], two: [1, 1] } },
  {
    id: 'dodin',
    link: { url: 'https://dodin.app', label: 'Dodin website' },
    place: { four: [3, 1], three: [3, 1], two: [2, 2] },
  },
  { id: 'nescio', place: { four: [4, 2], three: [2, 2], two: [1, 3] } },
  {
    id: 'linkedin',
    link: { url: 'https://www.linkedin.com/in/gijspeters', label: 'Gijs Peters on LinkedIn' },
    place: { four: [1, 2], three: [1, 2], two: [2, 3] },
  },
];
