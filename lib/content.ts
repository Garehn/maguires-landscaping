export const studio = {
  name: 'Maguires Landscaping',
  short: 'Maguires',
  tagline: 'Gardens that hold time.',
  email: 'studio@maguireslandscaping.com.au',
  phone: '+61 2 4900 0000',
  area: 'Charlestown · Newcastle · Lake Macquarie · Hunter coast',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Request a quote' },
];

export const home = {
  hero: {
    eyebrow: 'Landscape design, build & construction · Charlestown, Newcastle',
    title: 'Gardens that hold time.',
    sub: 'A Charlestown studio designing and building considered outdoor spaces across Newcastle and Lake Macquarie — retaining walls and structural decks, paved courtyards, pool surrounds, and the planting that ties them together.',
  },
  intro:
    'We design and build gardens that settle into a place — and on Newcastle blocks that usually means a fair amount of construction first. Retaining walls, footings, structural timber, drainage. Quiet compositions of stone, timber, water and planting on top. The work is slow on purpose. We take on a small number of projects each year out of the Charlestown studio, and we stay with them until the planting has rooted.',
  pullQuote:
    'A good garden is the one you forget you have. It is simply there, becoming itself.',
  testimonial: {
    quote:
      'They listened first, drew second, dug third. The retaining alone took six weeks — and two years on, the garden is still the best thing we did to the house.',
    author: 'Eleanor M.',
    project: 'Merewether — retained rear garden and courtyard',
  },
};

// The six core capabilities. Shown on the home page near the top.
export const coreServices = [
  {
    id: 'design',
    title: 'Landscape Design',
    body: 'Site survey, master plan and planting design — measured drawings, not mood boards.',
    icon: 'design' as const,
  },
  {
    id: 'hardscape',
    title: 'Hardscape & Construction',
    body: 'Engineered retaining walls, footings, paving, structural timber decks, pergolas, pool surrounds and outdoor rooms — the build work most Newcastle blocks need before any planting goes in.',
    icon: 'hardscape' as const,
  },
  {
    id: 'planting',
    title: 'Planting & Horticulture',
    body: 'Trees, hedges and garden beds — plant palettes built for the Hunter soil and coastal climate.',
    icon: 'planting' as const,
  },
  {
    id: 'turf',
    title: 'Lawn & Turf',
    body: 'New lawn installation, renovation and a quarterly care programme.',
    icon: 'turf' as const,
  },
  {
    id: 'irrigation',
    title: 'Irrigation & Drainage',
    body: 'Smart drip and spray systems, stormwater detention and subsurface drainage.',
    icon: 'irrigation' as const,
  },
  {
    id: 'lighting',
    title: 'Garden Lighting',
    body: 'Low-voltage path, feature and architectural lighting — designed and installed.',
    icon: 'lighting' as const,
  },
];

export type CoreServiceIcon = (typeof coreServices)[number]['icon'];

export const services = [
  {
    id: 'design',
    title: 'Garden Design',
    body: 'Site survey, master plan, planting design, and full documentation. We work in measured drawings, not mood boards. You leave with a plan you could hand to any builder — but ideally hand to us.',
    image: 'service_design' as const,
  },
  {
    id: 'build',
    title: 'Landscape Build & Construction',
    body: 'Retaining walls, footings, structural decks, stonework, carpentry, drainage, irrigation, lighting. Our crews handle the construction side — engineered retaining, pool surrounds and outdoor rooms — that Charlestown and Lake Macquarie blocks tend to need. Materials chosen for Hunter coastal air: bluestone, hardwood, marine-grade steel, lime mortar.',
    image: 'service_build' as const,
  },
  {
    id: 'planting',
    title: 'Planting & Horticulture',
    body: 'Plant palettes built for Hunter soil and the salt of the coast, not a catalogue. We grow on key specimens at our nursery so they go in mature. Soil first, plants second — most gardens fail underground.',
    image: 'service_planting' as const,
  },
  {
    id: 'care',
    title: 'Ongoing Care',
    body: 'Quarterly visits to edit, prune, feed, and replant. A new garden is half-finished on the day it is planted. Our care plans hold it in shape while it grows in.',
    image: 'service_care' as const,
  },
];

export const process = [
  {
    n: '01',
    title: 'Consultation',
    body: 'A site visit and a long conversation. We walk the garden, look at the house, and ask how you live. By the end we know whether the project is right for both of us.',
    image: 'process_consult' as const,
  },
  {
    n: '02',
    title: 'Design',
    body: 'Survey, concept, master plan, planting plan, lighting plan. Two formal presentations and as many conversations between as the work needs. You sign off before we cost the build.',
    image: 'process_design' as const,
  },
  {
    n: '03',
    title: 'Build & construction',
    body: 'Programmed across structure, stone, soil and planting — retaining and footings first, then the decks and paving, then the garden on top. One project lead on site every day. Weekly client updates with photographs. We finish what we start.',
    image: 'process_build' as const,
  },
  {
    n: '04',
    title: 'Care',
    body: 'The first year is the one that matters. We visit quarterly, edit the planting, and replace anything that does not establish. By year two the garden is yours to enjoy.',
    image: 'process_care' as const,
  },
];

export const portfolio = [
  {
    id: 'merewether-courtyard',
    title: 'Retained rear garden & courtyard',
    location: 'Merewether, NSW',
    year: '2024',
    image: 'portfolio_1' as const,
  },
  {
    id: 'warners-bay-lakeside',
    title: 'Lakeside deck & garden build',
    location: 'Warners Bay, NSW',
    year: '2023',
    image: 'portfolio_2' as const,
  },
  {
    id: 'cooks-hill-terrace',
    title: 'Terraced courtyard & pergola',
    location: 'Cooks Hill, NSW',
    year: '2023',
    image: 'portfolio_3' as const,
  },
  {
    id: 'eleebana-grounds',
    title: 'Pool surround & grounds',
    location: 'Eleebana, NSW',
    year: '2022',
    image: 'portfolio_4' as const,
  },
];

export const recentJobs = [
  { image: 'slider_1' as const, caption: 'Merewether — retained courtyard at dusk' },
  { image: 'slider_2' as const, caption: 'Bar Beach — coastal pool surround' },
  { image: 'slider_3' as const, caption: 'New Lambton — parterre & olive' },
  { image: 'slider_4' as const, caption: 'Cooks Hill — kitchen garden & pergola' },
  { image: 'slider_5' as const, caption: 'Warners Bay — structural lakeside deck' },
  { image: 'slider_6' as const, caption: 'Adamstown Heights — jacaranda vista' },
  { image: 'portfolio_1' as const, caption: 'Merewether — front courtyard & retaining' },
  { image: 'portfolio_3' as const, caption: 'Cooks Hill — terrace build' },
];

export const beforeAfters = [
  {
    id: 'ba1',
    label: 'Merewether — front yard',
    before: 'ba1_before' as const,
    after: 'ba1_after' as const,
  },
  {
    id: 'ba2',
    label: 'Cooks Hill — terrace',
    before: 'ba2_before' as const,
    after: 'ba2_after' as const,
  },
  {
    id: 'ba3',
    label: 'Eleebana — entry',
    before: 'ba3_before' as const,
    after: 'ba3_after' as const,
  },
];

export const about = {
  lead:
    'Maguires is a landscape design, build and construction studio based in Charlestown. We take on a small number of projects a year across Newcastle and Lake Macquarie — most of them involve a serious amount of structural work before the planting goes in — and we look after them long after.',
  body: [
    'The studio was founded on a simple idea: that a garden is a piece of architecture, a piece of construction, a piece of agriculture, and a piece of someone\'s home — and it deserves to be handled with all four in mind.',
    'We draw in measured plans. We build with crews we have worked with for years, including our own structural crew — so the retaining walls, footings and decks are not subcontracted at the last hour. We plant from a nursery we run ourselves, so the trees that go in are not the ones that fit in a ute — they are the ones the garden needed.',
  ],
  pullQuote:
    'We are not the cheapest. We are not the fastest. We are the ones still on the phone in year three.',
  values: [
    {
      title: 'Built to last',
      body: 'Engineered retaining, real footings, proper drainage. The construction work is the half you do not see — and the half that decides whether the garden lasts.',
    },
    {
      title: 'Materials that age',
      body: 'Bluestone, hardwood, marine-grade steel, lime mortar. Nothing the salt off the Hunter coast will chew through in five years.',
    },
    {
      title: 'Soil first',
      body: 'Most failed gardens fail underground. We spend the budget below grade where it counts.',
    },
    {
      title: 'Slow on purpose',
      body: 'We take six to eight projects a year out of the Charlestown studio. Yours is one of them or it is not — we will not stretch.',
    },
  ],
};

export const contact = {
  title: 'Request a quote',
  lead:
    'Tell us about the project. We reply to every enquiry within two business days. If we are not the right fit we will say so, and point you to someone who is.',
};
