// ─────────────────────────────────────────────────────────────
//  All site copy lives here.
//  Work: picked from github.com/Michael-ai470 (December 2026 review).
//  Resume: from Michael's CV. Anything marked TODO still needs his input.
// ─────────────────────────────────────────────────────────────
export const content = {
  firstName: 'Michael',
  lastName: 'Ajibola',
  logoText: 'Ajibola',

  location: 'Based in Lagos, Nigeria',

  // One or two sentences under the name.
  // Welcome first, then the offer: who it is for, how fast, and the guarantee (30 days, money back if
  // anything breaks; spelled out in the contact availability badges). Keeps "Get In Touch" on the first screen.
  // \u2060 (word joiner) around the dash stops "1–3" breaking across two lines.
  intro: 'I design and build premium websites and AI tools for brands and founders. Live in 1\u2060–\u20603\u00a0weeks, with a 30-day money-back guarantee.',

  // Shown on the right on desktop, under the name on mobile.
  services: ['Web Development', 'Motion & Interaction', 'AI Automation'],

  cta: {
    label: 'Get In Touch',
    href: '/#contact', // goes to the contact section, where the form and email both live
  },
  email: 'michaelajibola070@gmail.com',

  // "30+ projects": confirmed by Michael (December 2026).
  trustedBy: { before: 'Trusted by studios and founders, with ', strong: '30+ projects', after: ' shipped' },

  // Small circles beside the trust line: clients from the Work section.
  // Client logos, taken from each client's own site (Sofia's mark is redrawn from its "S" badge).
  clientAvatars: [
    { src: '/clients/el-global.webp', alt: 'El-Global Business' },
    { src: '/clients/mide-shotzx.webp', alt: 'Mide Shotzx' },
    { src: '/clients/slazor.svg', alt: 'Slazor' },
    { src: '/clients/relevance.webp', alt: 'Relevance Touch' },
    { src: '/clients/sofia.svg', alt: 'Sofia' },
  ],

  nav: [
    { label: 'Home', href: '/#top' },
    { label: 'Work', href: '/#work' },
    { label: 'Resume', href: '/#resume' },
    { label: 'Contact', href: '/#contact' },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/Michael-ai470' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michaelajibola/' },
    { label: 'Instagram', href: 'https://www.instagram.com/the_automation_genius/' },
  ],

  // ── Work ───────────────────────────────────────────────────
  // Order: everything with a live site first, in the order pinned on GitHub; work without one goes last.
  // cat: 'client' | 'product' | 'tool'
  // c / t: accent colour and its light tint, used for the preview card and detail sheet
  // image: cover in /public/work (taken from the live site). Without one, `kind` picks a drawn screen.
  // thumb: the phone capture used beside each row on small screens
  // win: the one result a visitor should take away, shown on hover and under the row on phones
  // link: the live site. repo: the code.
  // featured: one of the six live projects in the opening "Live" view.
  // extra: more from GitHub. Shown only under All (never in Live or the category filters).
  // headline / shots: for projects without a case study, the quick view's headline and its desktop and phone screens.
  projects: [
    {
      id: 'el-global', featured: true, name: 'El-Global Business', cat: 'client', c: '#B07A3A', t: '#F3E6D5', year: '2026',
      image: '/work/el-global.webp', thumb: '/work/thumbs/el-global.webp',
      line: 'Site for a private acquisitions group: jets, superyachts, landmark estates and off-market deals, across seven divisions with their own deal tools.',
      win: ['31 pages', 'across seven divisions, rebuilt in 9 days'],
      role: 'Design, development and a motion system built from scratch',
      tags: ['Client site', 'Multi-division', 'Deal memo & valuation tools', 'Motion'],
      metrics: [['31', 'pages'], ['7', 'divisions']],
      link: 'https://el-globalbusiness.vercel.app', repo: 'https://github.com/Michael-ai470/El-Global-Limited',
    },
    {
      id: 'mide-shotzx', featured: true, name: 'Mide Shotzx', cat: 'client', c: '#C8902E', t: '#F6EBD6', year: '2025 — 2026',
      image: '/work/mide-shotzx.webp', thumb: '/work/thumbs/mide-shotzx.webp',
      line: 'Website for a photography and film studio in Akure. An editorial dark redesign with a four-photo hero reel, film pages and scroll-driven motion.',
      win: ['56 photos', 'sharp on every screen, never drawn larger than their file'],
      role: 'Design, front-end development and motion',
      tags: ['Client site', 'HTML, CSS & JS', 'GSAP + Lenis', 'Vercel'],
      metrics: [['6', 'pages'], ['16 mo', 'of iteration']],
      link: 'https://mide-shotzx.vercel.app', repo: 'https://github.com/Michael-ai470/Mide-Shotzx',
    },
    {
      id: 'slazor', featured: true, name: 'Slazor', cat: 'client', c: '#1A9C91', t: '#D9F2EF', year: '2026',
      image: '/work/slazor.webp', thumb: '/work/thumbs/slazor.webp',
      line: 'Studio website for Slazor Limited: a WebGL hall where one cloud of light takes the shape of each of 14 projects, with intro-call booking built in.',
      win: ['14 projects', 'each with its own live 3D form, plus booking in the visitor\'s time zone'],
      role: 'Front-end engineering, WebGL and interaction (as CTO)',
      tags: ['Client site', 'Three.js', 'Custom shaders', 'Booking'],
      metrics: [['14', 'projects'], ['15k', 'points']],
      link: 'https://slazor.vercel.app', repo: 'https://github.com/Michael-ai470/Slazor-Website-Redesign',
    },
    {
      id: 'sofia', featured: true, name: 'Sofia', cat: 'client', kind: 'sofia', c: '#5B4BDB', t: '#E8E5FF', year: '2026',
      image: '/work/sofia.webp', thumb: '/work/thumbs/sofia.webp',
      line: 'AI document platform: CVs, recruiting, business plans, tax, contracts, finance and letters, with accounts, credits and Monnify and Paystack payments.',
      win: ['29 tools', 'for CVs, hiring, plans and contracts, paid in naira credits'],
      role: 'Full-stack: Python and Flask, AI integration, UI',
      tags: ['Python', 'Flask', 'Multi-provider AI', 'Monnify + Paystack'],
      metrics: [['29', 'tools'], ['7', 'AI engines']],
      link: 'https://sofia.ng',
    },
    {
      id: 'winter-store', featured: true, name: 'Slazor Winter Store', cat: 'client', c: '#3E63DD', t: '#E2E8FB', year: '2026',
      image: '/work/winter-store.webp', thumb: '/work/thumbs/winter-store.webp',
      line: 'A 3D storefront hero for Slazor\'s winter wear: twelve garments on a rail, modelled in code, that turn to face you when you point at them.',
      win: ['12 garments', 'modelled in code, no 3D files, built in a day'],
      role: 'Concept, 3D scene and interaction',
      tags: ['Client site', 'Three.js', 'WebGL', 'Interaction'],
      metrics: [['12', 'garments'], ['0', 'model files']],
      link: 'https://slazor-winter-store.vercel.app', repo: 'https://github.com/Michael-ai470/SLAZOR-Winter-Store-Website',
    },
    {
      id: 'voiceledger', featured: true, name: 'VoiceLedger AI', cat: 'product', c: '#16A34A', t: '#DDF5E6', year: '2026',
      image: '/work/voiceledger.webp', thumb: '/work/thumbs/voiceledger.webp',
      line: 'WhatsApp-first bookkeeping for small businesses: a 10-second voice note in English, Pidgin or Yoruba becomes an invoice and a polite debt reminder.',
      win: ['3 languages', 'English, Pidgin and Yoruba voice notes, straight from WhatsApp'],
      role: 'Product concept, design and landing page',
      tags: ['Product', 'WhatsApp', 'Landing page', 'Waitlist'],
      metrics: [],
      link: 'https://voiced-ledger.vercel.app', repo: 'https://github.com/Michael-ai470/Voiced-Ledger',
    },
    // ── More from GitHub: live, and shown under All (not in the opening Live view) ──
    {
      id: 'relevance', extra: true, headline: 'A media studio’s seven years, in one booking-ready site',
      shots: ['/work/relevance/home-desktop.webp', '/work/relevance/home-mobile.webp'], name: 'Relevance Touch', cat: 'client', c: '#B8923F', t: '#F4EBD8', year: '2026',
      image: '/work/relevance.webp', thumb: '/work/thumbs/relevance.webp',
      line: 'Site for a Lagos media studio: photography, film, drone, live streaming and audio, with a portfolio, an artists page and booking.',
      win: ['7+ years', 'of a studio\'s work, from weddings to live streams, in one site'],
      role: 'Design and front-end development',
      tags: ['Client site', 'Media studio', 'Portfolio', 'Booking'],
      metrics: [],
      link: 'https://relevance-touch-media.vercel.app', repo: 'https://github.com/Michael-ai470/Relevance-Touch-Media',
    },
    {
      id: 'almond', extra: true, headline: 'A quiet teaser for a hotel that hasn’t opened yet',
      shots: ['/work/almond/home-desktop.webp', '/work/almond/home-mobile.webp'], name: 'Almond', cat: 'client', c: '#A5612F', t: '#F3E5D6', year: '2026',
      image: '/work/almond.webp', thumb: '/work/thumbs/almond.webp',
      line: 'Pre-launch site for Almond, the third boutique hotel from the team behind Yellow Door, opening in Abuja.',
      win: ['Opening soon', 'a calm, almond-toned teaser built before the doors open'],
      role: 'Design and front-end development',
      tags: ['Client site', 'Hospitality', 'Pre-launch'],
      metrics: [],
      link: 'https://almondbyyellowdoorcom.vercel.app/', repo: 'https://github.com/Michael-ai470/Almond-Hotel',
    },
    {
      id: 'p-creative', extra: true, headline: 'A designer’s portfolio that lets the work lead',
      shots: ['/work/p-creative/home-desktop.webp', '/work/p-creative/home-mobile.webp'], name: 'P+creative', cat: 'client', c: '#3C3C44', t: '#E7E7EA', year: '2026',
      image: '/work/p-creative.webp', thumb: '/work/thumbs/p-creative.webp',
      line: 'Portfolio homepage for a Nigerian brand designer: a minimal, filterable project grid with a featured case study and contact.',
      win: ['3 kinds', 'of work, brand, social and tributes, behind one filter'],
      role: 'Design and front-end development',
      tags: ['Client concept', 'Portfolio', 'Filterable grid'],
      metrics: [],
      link: 'https://p-creative-graphics-portfolio.vercel.app', repo: 'https://github.com/Michael-ai470/Graphics-Portfolio',
    },
    {
      id: 'ajy-studios', extra: true, headline: 'My studio’s site: work, packages and a call to book',
      shots: ['/work/ajy-studios/home-desktop.webp', '/work/ajy-studios/home-mobile.webp'], name: 'Ajy_KingOfficial', cat: 'studio', c: '#B8902A', t: '#F5ECD3', year: '2026',
      image: '/work/ajy-studios.webp', thumb: '/work/thumbs/ajy-studios.webp',
      line: 'Site for my own web design and AI automation studio: work, services, process, packages and a booking call.',
      win: ['30+ brands', 'shipped, with packages and a call to book on one page'],
      role: 'Founder: design, copy and build',
      tags: ['Own studio', 'Web design', 'AI automation'],
      metrics: [],
      link: 'https://ajy-king-official-studios.vercel.app', repo: 'https://github.com/Michael-ai470/Ajy_KingOfficial-Studios',
    },
    {
      id: 'amber-dev', extra: true, headline: 'A calculator that sells automation with your own numbers',
      shots: ['/work/amber-dev/home-desktop.webp', '/work/amber-dev/home-mobile.webp'], name: 'AmmberDev', cat: 'studio', c: '#C08A1E', t: '#F6EBCF', year: '2026',
      image: '/work/amber-dev.webp', thumb: '/work/thumbs/amber-dev.webp',
      line: 'Site for AmmberDev, my AI automation studio, with a calculator that shows a visitor the hours one manual task costs them.',
      win: ['Days → hours', 'a live calculator does the selling, with the visitor\'s own numbers'],
      role: 'Founder: design, copy and build',
      tags: ['Own studio', 'AI automation', 'Calculator'],
      metrics: [],
      link: 'https://ammberdev.vercel.app', repo: 'https://github.com/Michael-ai470/AmmberDev',
    },
    {
      id: 'fight-the-bill', extra: true, headline: 'Three letters and a checklist, for one email address',
      shots: ['/work/fight-the-bill/home-desktop.webp', '/work/fight-the-bill/home-mobile.webp'], name: 'Fight the Bill', cat: 'product', c: '#D2402F', t: '#FBE1DC', year: '2026',
      image: '/work/fight-the-bill.webp', thumb: '/work/thumbs/fight-the-bill.webp',
      line: 'Landing page for a free medical-bill rescue pack: three letters, seven phone scripts and a 15-minute checklist, for one email address.',
      win: ['3 letters', 'seven scripts and a checklist, offered behind a single field'],
      role: 'Copy, design and landing page',
      tags: ['Product', 'Landing page', 'Lead magnet'],
      metrics: [],
      link: 'https://fight-the-bill.vercel.app', repo: 'https://github.com/Michael-ai470/Fight-The-Bill',
    },
    {
      id: 'beyond-code', extra: true, headline: 'A sales page for my first-paid-client ebook',
      shots: ['/work/beyond-code/home-desktop.webp', '/work/beyond-code/home-mobile.webp'], name: 'Beyond Code 101', cat: 'product', c: '#E0484E', t: '#FCE1E2', year: '2025',
      image: '/work/beyond-code.webp', thumb: '/work/thumbs/beyond-code.webp',
      line: 'Sales page for my ebook on landing a first paid client in seven days, with checkout, a free chapter and a contents preview.',
      win: ['7 days', 'to a first paid client, the promise of the book this page sells'],
      role: 'Author, copy, design and build',
      tags: ['Product', 'Ebook', 'Sales page'],
      metrics: [],
      link: 'https://beyond-code-101-signup.vercel.app', repo: 'https://github.com/Michael-ai470/BYC-101-signup',
    },
    // ── Motion lab: small builds that each show one skill (shown under All and Motion lab) ──
    {
      id: 'halcyon', extra: true, name: 'Halcyon Estate', cat: 'lab', c: '#2F8F86', t: '#DCF1EE', year: '2026',
      image: '/work/halcyon.webp', thumb: '/work/thumbs/halcyon.webp',
      line: 'A scroll-driven 3D hero for a coastal estate: glide up the stone steps of a villa at golden hour as the front door opens. Every object is modelled in Three.js code.',
      win: ['0 files', 'of 3D models or photos: the villa, palms and sea are all code'],
      role: 'Concept, 3D scene and motion',
      tags: ['Three.js', 'WebGL', 'Scroll-driven', 'Hero'],
      metrics: [],
      link: 'https://halcyon-estate-hero.vercel.app',
      repo: 'https://github.com/Michael-ai470/Halcyon-Estate-Hero',
    },
    {
      id: 'outpost', extra: true, name: 'Outpost', cat: 'lab', c: '#C9463A', t: '#FBE0DA', year: '2026',
      image: '/work/outpost.webp', thumb: '/work/thumbs/outpost.webp',
      line: 'An illustrated cabin-travel site: three destinations, layered parallax, scene-to-scene transitions and an Explore that zooms you into the night. Every illustration is drawn in code.',
      win: ['6 scenes', 'drawn as layered SVG, with a transition between every one'],
      role: 'Concept, illustration in code and motion',
      tags: ['SVG', 'Web Animations', 'Parallax', 'Prototype'],
      metrics: [],
      link: 'https://outpost-scenes.vercel.app',
      repo: 'https://github.com/Michael-ai470/Outpost-Scenes',
    },
    {
      id: 'motion-kit', name: 'Web Motion Kit', cat: 'tool', kind: 'motion', c: '#E4572E', t: '#FCE3DA', year: '2026',
      line: 'Plug-and-play motion library for the web: scroll effects, heroes and hover effects on GSAP and Lenis. No build step, no framework.',
      win: ['53 recipes', 'reused across the client sites above'],
      role: 'Author',
      tags: ['Open source', 'JavaScript', 'GSAP', 'Lenis'],
      metrics: [['53', 'recipes'], ['78', 'functions']],
      link: '', repo: 'https://github.com/Michael-ai470/web-motion-kit',
    },
  ],

  // ── Resume (from the CV) ───────────────────────────────────
  resume: {
    text: 'Web developer and founder, and a Chemical Engineering student at the Federal University of Technology Akure. I lead technical direction at Slazor Limited and run Ajy_KingOfficial and AmmberDev, taking projects from brief to launch: design, code, motion and the client relationship.',
    cv: '', // TODO: '/cv.pdf' once the updated CV is ready (the button stays hidden until set)
    linkedin: 'https://www.linkedin.com/in/michaelajibola/',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind', 'Python', 'Flask', 'GSAP', 'WordPress', 'Git & GitHub', 'Figma', 'SEO'],
    jobs: [
      // [role, organisation, dates, one-line summary]
      ['Chief Technical Officer', 'Slazor Limited', 'Jun 2026 — Now', 'Lead technical direction and product development. Deliver website revamps and portfolio builds hands-on, alongside a five-person team.'],
      ['Founder', 'AmmberDev', '2026 — Now', 'A studio delivering creative and AI automation work that turns days of manual tasks into hours.'],
      ['CEO & Founder', 'Ajy_KingOfficial', 'Jan 2024 — Now', 'Digital product studio. Lead creative and technical direction, branding, client acquisition and end-to-end delivery.'],
      ['Student Trainee, SWEP II', 'Ondo State Ministry of Water Resources', 'Aug — Oct 2026', 'Nine weeks across quality control, water treatment and engineering: water analysis, treatment unit operations and HDPE pipe systems.'],
    ],
    education: 'B.Eng. Chemical Engineering (in view), Federal University of Technology Akure',
    certifications: 'IT Fundamentals · TTPC Internship Bootcamp',
  },

  // ── Results ────────────────────────────────────────────────
  // Only numbers that can be checked: from the repos and commit history, or confirmed by Michael.
  results: {
    title: 'Numbers you can check',
    intro: 'Every figure here comes from the work itself: the commits, the files and the live sites. Each one links to the case study that shows how.',
    stats: [
      { value: '30+', label: 'websites and products shipped for clients and my own studios, from first brief to launch', href: '/#work' },
      { value: '9 days', label: 'to rebuild El-Global Business: 31 pages across seven divisions, live in under two weeks', href: '/work/el-global/' },
      { value: '78%', label: 'lighter hero video on El-Global (15.9 MB to 3.5 MB), so the first screen loads faster on phones, still in full HD', href: '/work/el-global/' },
      { value: '53', label: 'open-source motion recipes, so new client sites get polished motion without starting from zero', href: '/work/motion-kit/' },
    ],
    // a way to the contact form right after the proof
    cta: { text: 'A slow site, or a launch that has to land?', link: 'Let’s talk' },
    builtFor: ['Slazor', 'Mide Shotzx', 'El-Global Business', 'Sofia', 'Relevance Touch', 'AmmberDev', 'Ajy_KingOfficial'],
  },

  // ── Contact ────────────────────────────────────────────────
  contact: {
    title: "Let's build something good.",
    text: 'Have a role, a project or an idea? Send a note and I will get back to you.',
    // Shown above the form (booking window and turnaround confirmed by Michael, December 2026).
    availability: { booking: 'Booking projects for Q1 2027', turnaround: 'Most builds take 1 to 3 weeks', guarantee: '30-day money-back guarantee if anything breaks', reply: 'Replies within a day' },
    // Shown when a visitor picks "Freelance project". Both optional; ranges confirmed by Michael.
    timelines: ['As soon as possible', 'Within a month', 'In 1 to 3 months', 'Just exploring'],
    budgets: ['Under $1,000', '$1,000 to $3,000', '$3,000 to $8,000', '$8,000 or more', 'Not sure yet'],
    // messages from the form are delivered by Formspree to Michael's inbox
    formspree: 'https://formspree.io/f/xwlbvqep',
  },
};
