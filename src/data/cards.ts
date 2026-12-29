// Where a card sits on the wide boards, as a CSS grid-area: "row / column",
// optionally followed by "/ span rows / span columns". Cells without a card stay empty.
// Narrower screens ignore this and fill up in list order: two columns on a portrait tablet (where the logo
// spans both if that leaves no gap), one on a phone.
interface Place {
  four: string; // 4 x 2, laptop
  three: string; // 3 x 2, small laptop or landscape tablet
}

export interface Card {
  id: 'pivd' | 'dodin' | 'aiguille' | 'nescio' | 'linkedin';
  link?: { url: string; label: string }; // makes the whole card a link
  place: Place;
}

export const contact = {
  email: 'gijs@pivd.eu',
  kvk: '93686625',
  vat: 'NL005036484B11',
};

export const cards: Card[] = [
  { id: 'pivd', place: { four: '1 / 1 / span 2 / span 2', three: '1 / 1' } },
  {
    id: 'dodin',
    link: { url: 'https://dodin.app', label: 'Dodin website' },
    place: { four: '1 / 3', three: '1 / 2' },
  },
  {
    id: 'aiguille',
    link: { url: 'https://aiguille.app', label: 'Aiguille ski app' },
    place: { four: '2 / 3', three: '2 / 2' },
  },
  {
    id: 'nescio',
    link: { url: '/nescio/', label: 'Nescio, a writing app for Mac' },
    place: { four: '2 / 4', three: '2 / 3' },
  },
  {
    id: 'linkedin',
    link: { url: 'https://www.linkedin.com/in/gijspeters', label: 'Gijs Peters on LinkedIn' },
    place: { four: '1 / 4', three: '1 / 3' },
  },
];
