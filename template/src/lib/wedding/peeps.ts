// The four body figures (drawn in Figma / Open Peeps style, exported as SVG) and how to animate them.
// neck = where the head layer is cut and pivots, as a fraction of the figure's own box.
// faces = which way the figure looks, so we can mirror it to look inward from either screen edge.
export type FigureKey = 'groom-1' | 'bride-1';

export type Figure = {
  src: string;
  w: number;
  h: number;
  height: number; // CSS px at desktop scale; mobile scales by --peep-s
  neck: { x: number; y: number };
  faces: 'left' | 'right' | 'front';
  quips: string[];
};

export const FIGURES: Record<FigureKey, Figure> = {
  'groom-1': {
    src: '/wedding/peeps/groom-body-1.svg', w: 1166, h: 1163, height: 230,
    neck: { x: 0.47, y: 0.447 }, faces: 'front',
    quips: ['Hello!', 'Careful, I blush easily.', 'Team Groom says hi!', 'Yes, those are heart eyes.'],
  },
  'bride-1': {
    src: '/wedding/peeps/bride-top-1.svg', w: 1110, h: 1500, height: 240,
    neck: { x: 0.555, y: 0.363 }, faces: 'right',
    quips: ['Hello!', 'Poke me again, I dare you.', 'Team Bride says hi!', 'Dance-floor ready.'],
  },
};

// text is optional: only the RSVP moments talk
export type Spec = { figure: FigureKey; side: 'left' | 'right'; text?: string };

// Which pair appears at which section (ids live in Invite.tsx). Only the RSVP section has one now.
export const MOMENTS: { id: string; specs: Spec[] }[] = [
  {
    id: 'rsvp',
    specs: [
      { figure: 'groom-1', side: 'left', text: 'Say yes. Please.' },
      { figure: 'bride-1', side: 'right', text: 'We saved you a plate.' },
    ],
  },
];

export const CHEER: Spec[] = [
  { figure: 'groom-1', side: 'left', text: 'Yaaay!' },
  { figure: 'bride-1', side: 'right', text: 'See you there!' },
];
