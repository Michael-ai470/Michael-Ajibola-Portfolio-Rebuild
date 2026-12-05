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
  intro: 'I design and build premium websites, motion-rich interfaces and AI tools for brands, studios and founders.',

  // Shown on the right on desktop, under the name on mobile.
  services: ['Web Development', 'Motion & Interaction', 'AI Automation'],

  cta: {
    label: 'Get In Touch',
    href: 'mailto:michaelajibola070@gmail.com',
  },
  email: 'michaelajibola070@gmail.com',

  // "30+ projects": confirmed by Michael (December 2026).
  trustedBy: { before: 'Trusted by studios and founders, with ', strong: '30+ projects', after: ' shipped' },

  // Small circles beside the trust line: clients from the Work section.
  clientAvatars: [
    { initials: 'MS' }, // Mide Shotzx
    { initials: 'EG' }, // El-Global Business
    { initials: 'RT' }, // Relevance Touch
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
  // cat: 'client' | 'product' | 'tool'
  // c / t: accent colour and its light tint, used for the preview card and detail sheet
  // image: cover in /public/work (taken from the live site). Without one, `kind` picks a drawn screen.
  // metrics: [value, label] pairs, all taken from the repos themselves.
  projects: [
    {
      id: 'mide-shotzx', name: 'Mide Shotzx', cat: 'client', c: '#C8902E', t: '#F6EBD6', year: '2025 — 2026',
      image: '/work/mide-shotzx.webp',
      line: 'Website for a photography and film studio in Akure. An editorial dark redesign with a four-photo hero reel, film pages and scroll-driven motion.',
      role: 'Design, front-end development and motion',
      tags: ['Client site', 'HTML, CSS & JS', 'GSAP + Lenis', 'Vercel'],
      metrics: [['6', 'pages'], ['16 mo', 'of iteration']],
      link: 'https://mide-shotzx.vercel.app',
    },
    {
      id: 'el-global', name: 'El-Global Business', cat: 'client', c: '#B07A3A', t: '#F3E6D5', year: '2026',
      image: '/work/el-global.webp',
      line: 'Site for a private acquisitions group: jets, superyachts, landmark estates and off-market deals, across seven divisions with their own deal tools.',
      role: 'Design, development and a motion system built from scratch',
      tags: ['Client site', 'Multi-division', 'Deal memo & valuation tools', 'Motion'],
      metrics: [['31', 'pages'], ['7', 'divisions']],
      link: 'https://el-globalbusiness.vercel.app',
    },
    {
      id: 'sofia', name: 'Sofia', cat: 'client', kind: 'sofia', c: '#5B4BDB', t: '#E8E5FF', year: '2026',
      line: 'AI document platform: CVs, recruiting, business plans, tax, contracts, finance and letters, with accounts, credits and Monnify and Paystack payments.',
      role: 'Full-stack: Python and Flask, AI integration, UI',
      tags: ['Python', 'Flask', 'Multi-provider AI', 'Monnify + Paystack'],
      metrics: [['29', 'tools'], ['7', 'AI engines']],
      link: '', // repo is public but has a committed .env; link it once that's cleaned up
    },
    {
      id: 'motion-kit', name: 'Web Motion Kit', cat: 'tool', kind: 'motion', c: '#E4572E', t: '#FCE3DA', year: '2026',
      line: 'Plug-and-play motion library for the web: scroll effects, heroes and hover effects on GSAP and Lenis. No build step, no framework.',
      role: 'Author',
      tags: ['Open source', 'JavaScript', 'GSAP', 'Lenis'],
      metrics: [['53', 'recipes'], ['78', 'functions']],
      link: 'https://github.com/Michael-ai470/web-motion-kit',
    },
    {
      id: 'voiceledger', name: 'VoiceLedger AI', cat: 'product', c: '#16A34A', t: '#DDF5E6', year: '2026',
      image: '/work/voiceledger.webp',
      line: 'WhatsApp-first bookkeeping for small businesses: a 10-second voice note in English, Pidgin or Yoruba becomes an invoice and a polite debt reminder.',
      role: 'Product concept, design and landing page',
      tags: ['Product', 'WhatsApp', 'Landing page', 'Waitlist'],
      metrics: [],
      link: 'https://voiced-ledger.vercel.app',
    },
  ],

  // ── Resume (from the CV) ───────────────────────────────────
  resume: {
    text: 'Web developer and founder, and a Chemical Engineering student at the Federal University of Technology Akure. I lead technical direction at Slazor Limited and run Ajy_KingOfficial and Amber Dev, taking projects from brief to launch: design, code, motion and the client relationship.',
    cv: '', // TODO: '/cv.pdf' once the updated CV is ready (the button stays hidden until set)
    linkedin: 'https://www.linkedin.com/in/michaelajibola/',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Tailwind', 'Python', 'Flask', 'GSAP', 'WordPress', 'Git & GitHub', 'Figma', 'SEO'],
    jobs: [
      // [role, organisation, dates, one-line summary]
      ['Chief Technical Officer', 'Slazor Limited', 'Jun 2026 — Now', 'Lead technical direction and product development. Deliver website revamps and portfolio builds hands-on, alongside a five-person team.'],
      ['Founder', 'Amber Dev', '2026 — Now', 'A studio delivering creative and AI automation work that turns days of manual tasks into hours.'],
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
      { value: '30+', label: 'websites and products shipped for clients and my own studios', href: '/#work' },
      { value: '9 days', label: 'to rebuild El-Global Business: 31 pages across seven divisions', href: '/work/el-global/' },
      { value: '78%', label: 'lighter hero video on El-Global, still 1080p (15.9 MB to 3.5 MB)', href: '/work/el-global/' },
      { value: '53', label: 'open-source motion recipes, now reused across client sites', href: '/work/motion-kit/' },
    ],
    builtFor: ['Slazor', 'Mide Shotzx', 'El-Global Business', 'Sofia', 'Relevance Touch', 'Amber Dev', 'Ajy_KingOfficial'],
  },

  // ── Contact ────────────────────────────────────────────────
  contact: {
    title: "Let's build something good.",
    text: 'Have a role, a project or an idea? Send a note and I will get back to you.',
  },
};
