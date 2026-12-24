import { useState, useEffect, useRef, useCallback } from 'react';
import {
  motion, useInView, AnimatePresence,
  useMotionValue, useSpring, useTransform, motionValue
} from 'framer-motion';
import {
  ArrowUpRight, ExternalLink, Send, Mail,
  Sun, Moon, Download, Menu, X,
  CheckCircle, Zap, Shield, Code2, Cpu, Server,
  ChevronRight, ChevronDown, MessageSquare, Tag,
  Dumbbell, Award, Wallet, Layers, Link2, Trophy, Palette, Terminal, Gamepad2,
  Copy, Check, GraduationCap, Users, Sparkles, Clock, Briefcase
} from 'lucide-react';
import './App.css';

/* ─── Brand SVG Icons ────────────────────────────────────────────────────── */
const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const LinkedinIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const XIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/* ─── Framer helpers ─────────────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay } },
});
const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.5, delay } },
});
const slideLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay } },
});
const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.88 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay } },
});
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const staggerFast = { hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.0 } } };

/* ─── Letter-by-letter text animation ── */
function AnimatedText({ text, className, delay = 0 }) {
  const letters = Array.from(text);
  return (
    <motion.span
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: delay } } }}
      initial="hidden"
      animate="show"
    >
      {letters.map((ch, i) => (
        <motion.span
          key={i}
          style={{ display: 'inline-block', whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
          variants={{
            hidden: { opacity: 0, y: 28, rotateX: -90 },
            show:   { opacity: 1, y: 0,  rotateX: 0,  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
        >{ch}</motion.span>
      ))}
    </motion.span>
  );
}

/* ─── Animated counter ── */
function Counter({ target, suffix = '', delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const num = parseInt(target, 10);
    if (isNaN(num)) { setCount(target); return; }
    let start = 0;
    const step = Math.ceil(num / 40);
    const id = setTimeout(() => {
      const interval = setInterval(() => {
        start = Math.min(start + step, num);
        setCount(start);
        if (start >= num) clearInterval(interval);
      }, 30);
    }, delay * 1000);
    return () => clearTimeout(id);
  }, [inView, target, delay]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── 3-D tilt card wrapper ── */
function TiltCard({ children, className, style, intensity = 12, ...rest }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 300, damping: 30 });

  const handleMouse = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  }, [x, y]);
  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  return (
    <motion.div
      className={className}
      style={{ ...style, rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      {...rest}
    >{children}</motion.div>
  );
}

/* ─── Magnetic button wrapper ── */
function MagneticBtn({ children, className, onClick, ...rest }) {
  const btnRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 350, damping: 25 });
  const sy = useSpring(y, { stiffness: 350, damping: 25 });

  const handleMouse = useCallback((e) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width  / 2) * 0.35);
    y.set((e.clientY - rect.top  - rect.height / 2) * 0.35);
  }, [x, y]);
  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);

  return (
    <motion.button
      ref={btnRef}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      {...rest}
    >{children}</motion.button>
  );
}

/* ─── Scroll progress bar ── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const fn = () => {
      const h = document.documentElement;
      setProgress(window.scrollY / (h.scrollHeight - h.clientHeight));
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <motion.div
      style={{
        position: 'fixed', top: 0, left: 0, height: '2px',
        background: 'var(--amber)', zIndex: 9998,
        scaleX: progress, transformOrigin: '0%',
      }}
    />
  );
}

/* ─── Data ───────────────────────────────────────────────────────────────── */
const SECTIONS    = ['home', 'projects', 'services', 'about', 'skills', 'contact'];
const NAV_LABELS  = ['Home', 'Projects', 'Services', 'About', 'Resume', 'Contact'];

const SOCIALS = [
  { label: 'GitHub',   Icon: GithubIcon,  href: 'https://github.com/ketanbisht',                      tip: 'GitHub' },
  { label: 'LinkedIn', Icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ketan-bisht-4b782b25b/', tip: 'LinkedIn' },
  { label: 'X',        Icon: XIcon,        href: 'https://x.com/k10ishere',                         tip: 'X / Twitter' },
  { label: 'Email',    Icon: Mail,         href: 'mailto:ketan.work30@gmail.com',                      tip: 'Email' },
];

/* ── Projects — the real centrepiece ── */
const PROJECTS = [
  {
    id: 'devdirect',
    name: 'DevDirect',
    tagline: 'Curated Developer Resource Directory',
    desc: 'A hand-curated directory of 74+ developer tools, frameworks, UI libraries, APIs, and AI tools — organized across 10 categories. Features a Stack Explorer with preset tech stacks, instant ⌘K search, tag-based filtering, user auth, resource bookmarking, custom lists, and community submissions.',
    challenge: 'Developer tooling discovery is fragmented across Twitter threads, Reddit posts, and blog articles. Build a single, opinionated resource hub that helps engineers find the right tool fast — without the noise.',
    solution: 'Built a full-stack directory with Next.js and a Supabase backend. Curated 74+ tools by hand across Deployment, UI Libraries, AI Tools, APIs, Hosting, and more. Stack Explorer presets (SaaS, AI, UI, Backend) let users zero in on their exact build context instantly.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Supabase', 'TypeScript'],
    metrics: ['74+ Curated Tools', '10 Categories', 'Organic Users'],
    category: 'tools',
    featured: true,
    live: 'https://devdirect.kten.space',
    color: '#6366f1',
    icon: Code2,
  },
  {
    id: 'ctrlplay',
    name: 'Ctrl+Play',
    tagline: 'Premium Web Gaming Hub',
    desc: 'A premium platform to easily discover and play highly interactive web games. Features a neobrutalist design system, complex Framer Motion animations, and custom gaming experiences.',
    challenge: 'Build a zero-friction, highly engaging user experience for web gaming discovery with modern animations and fluid transitions.',
    solution: 'Designed and implemented the entire platform using Next.js, Tailwind CSS, and Framer Motion. Curated original and addictive mini-games with immersive UI.',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    category: 'game',
    featured: true,
    live: 'https://ctrlplay.fun',
    color: '#b4ff5c',
    icon: Gamepad2,
  },
  {
    id: 'fitshit',
    name: 'FitShit',
    tagline: 'Multi-Tenant Gym Management SaaS',
    desc: 'Full-stack multi-tenant SaaS where each gym owner gets a branded subdomain, an admin dashboard with revenue analytics, member lifecycle management, custom pricing plans, and automated email announcements.',
    challenge: 'Design true multi-tenancy so gym owners manage their own members in complete isolation from every other gym on the same system.',
    solution: 'Subdomain-based tenant routing in Next.js + NestJS RolesGuard/JwtAuthGuard scoped per tenant. Bulk email fires only to ACTIVE members on each announcement.',
    tech: ['Next.js 14', 'NestJS', 'PostgreSQL', 'Prisma', 'JWT', 'Nodemailer', 'Docker'],
    metrics: ['Multi-Tenant Subdomains', 'CSV Member Import', 'Role-Based Auth'],
    category: 'saas',
    featured: true,
    github: 'https://github.com/ketanBisht/fitshit',
    live: 'https://fitshit.vercel.app/',
    color: '#E8A820',
    icon: Dumbbell,
  },
  {
    id: 'skills-on-chain',
    name: 'SkillsOnChain',
    tagline: 'Decentralised Credential Platform — Solana',
    desc: 'Authorized institutions mint non-transferable Soulbound Tokens onto a user\'s Solana wallet as tamper-proof proof of skills. Features time-locked employer portfolio sharing and public credential verification.',
    challenge: 'Traditional certificates are trivially faked. Build a trustless, on-chain credentialing system that non-crypto users can actually interact with.',
    solution: 'Custom Anchor/Rust smart contract with PDAs + role-based on-chain governance (Admin → Issuer → User). Nonce-signing wallet auth replaces passwords entirely.',
    tech: ['Solana', 'Anchor', 'Rust', 'React', 'TypeScript', 'Node.js', 'MongoDB', 'IPFS'],
    metrics: ['~400ms Minting', '<2s Verification', 'Solana Soulbound'],
    category: 'blockchain',
    featured: true,
    github: 'https://github.com/ketanBisht/chainCertificateSystem',
    live: 'https://skillsonchain.vercel.app/',
    color: '#9945FF',
    icon: Award,
  },
  {
    id: 'brutalistic',
    name: 'Brutalistic',
    tagline: 'Open-Source Neobrutalist React UI Library — npm',
    desc: 'Published npm package (@k10_here/brutalistic) with 18+ production-ready components — Button, Modal, Tabs, Accordion, Marquee, CustomCursor and more — using a strict Neobrutalist design system (thick borders, offset shadows, Yellow/Black/White palette).',
    challenge: 'Most UI libraries trend soft and minimal. Fill the gap for developers who want a visually distinct, high-contrast Neobrutalist design system without building one from scratch.',
    solution: 'Vite library mode with dual ESM + CJS output, class-variance-authority for variants, vite-plugin-dts for type generation, and a live Vercel doc site serving as an interactive playground.',
    tech: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'CVA', 'clsx', 'lucide-react'],
    metrics: ['1,200+ npm Downloads', '18+ Components', 'ESM + CJS'],
    category: 'library',
    featured: true,
    github: 'https://github.com/ketanBisht/brutalistic',
    live: 'https://brutalistic.vercel.app/',
    npm: 'https://www.npmjs.com/package/@k10_here/brutalistic',
    color: '#FF6B6B',
    icon: Layers,
  },
  {
    id: 'batuwa',
    name: 'Batuwa',
    tagline: 'Non-Custodial Multi-Chain Crypto Wallet',
    desc: 'A fully self-sovereign HD wallet for Solana and Ethereum, deployable as both a web app and a Chrome extension. One 12-word BIP39 seed phrase generates accounts for both chains — zero server ever touches your keys.',
    challenge: 'Support both Ethereum (secp256k1) and Solana (ed25519) key derivation in a single browser-based app with encrypted local storage and no server exposure.',
    solution: 'Independent chain modules with live RPC balance fetching via Alchemy. AES-encrypted mnemonic in localStorage, dual deployment via manifest.json for Chrome extension.',
    tech: ['React 19', 'Vite', 'ethers.js v6', '@solana/web3.js', 'BIP39', 'TweetNaCl', 'CryptoJS', 'Tailwind CSS 4'],
    category: 'blockchain',
    featured: false,
    github: 'https://github.com/ketanBisht/batuwa',
    live: 'https://batuwa-home.vercel.app/',
    npm: 'https://chromewebstore.google.com/detail/batuwa-wallet/bmcinobeebahpnbpgjphaengofjiigai',
    color: '#14F195',
    icon: Wallet,
  },
  {
    id: 'shawty',
    name: 'Shawty',
    tagline: 'Full-Stack URL Shortener — Neobrutalist UI',
    desc: 'Paste a long URL, get a shareable short link instantly. Features deterministic MD5 hashing for deduplication, a dual-layer in-memory cache for sub-millisecond redirects, click tracking, custom aliases, and IP-based rate limiting.',
    challenge: 'Build a fast, idempotent URL shortener where the same long URL always maps to the same short ID without redundant DB writes.',
    solution: 'MD5 → base64url shortId generation for determinism. In-memory Map cache in front of PostgreSQL for near-instant redirects. Rate limiter built from scratch inside the cache class.',
    tech: ['Next.js 15', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS 4', 'Framer Motion'],
    category: 'tools',
    featured: false,
    github: 'https://github.com/ketanBisht/shawty',
    live: 'https://shawty.vercel.app/',
    color: '#00D4FF',
    icon: Link2,
  },
  {
    id: 'unfair-wiki',
    name: 'UnfairWiki',
    tagline: 'Real-Time Multiplayer Wikipedia Race — with Chaos',
    desc: 'Multiplayer Wikipedia race game where players navigate from one article to a target by clicking internal links — but a server-side Chaos Engine randomly teleports everyone mid-race, so no lead is ever safe. Up to 8 players per room.',
    challenge: 'Intercept Wikipedia\'s internal links inside a sandboxed game UI and handle all real-time edge cases: disconnects, last-player-standing, rematch resets.',
    solution: 'Custom Express proxy fetches Wikipedia via API, then uses Cheerio to parse and rewrite every link. Socket.io room architecture broadcasts chaos events and tracks each player\'s full navigation path.',
    tech: ['React 18', 'Vite', 'Socket.io', 'Node.js', 'Express', 'Cheerio', 'Framer Motion'],
    category: 'game',
    featured: false,
    github: 'https://github.com/ketanBisht/game/tree/main/unfairWiki',
    live: 'https://unfairwiki.vercel.app/',
    color: '#F97316',
    icon: Trophy,
  },
  {
    id: 'matchit',
    name: 'matchIT',
    tagline: 'Color Memory Challenge Game',
    desc: 'Browser-based color memory game. A random color flashes for 3 seconds — then recreate it from memory using a custom Canvas-rendered HSV color wheel. Accuracy scored via Euclidean distance in RGB space across 5 rounds.',
    challenge: 'Build a precise color picker from scratch with no third-party library, and score accuracy mathematically rather than by visual comparison.',
    solution: 'Canvas color wheel procedurally generated pixel-by-pixel using trigonometry + HSV math. Scoring uses normalized Euclidean distance in RGB space (√(255²×3) as max). Single finite state machine drives all game phases.',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'Framer Motion', 'Tailwind CSS 4'],
    category: 'game',
    featured: false,
    github: 'https://github.com/ketanBisht/matchit',
    live: 'https://matchitt.vercel.app/',
    color: '#A855F7',
    icon: Palette,
  },
  {
    id: 'joking-terminal',
    name: 'joking-terminal',
    tagline: 'npm CLI — Random Jokes in Your Terminal',
    desc: 'A lightweight Node.js CLI that delivers random jokes straight to your terminal. Supports category filtering (programming, general, knock-knock), built with Commander.js for a clean CLI experience.',
    challenge: 'Build a zero-friction, fun developer tool that is genuinely useful during long coding sessions without any UI overhead.',
    solution: 'Commander.js for clean flag-based CLI design. Fetches from the Official Joke API and renders jokes in a minimal, readable terminal format. Installable globally via npm.',
    tech: ['Node.js', 'Commander.js', 'Official Joke API', 'npm CLI'],
    category: 'cli',
    featured: false,
    github: 'https://github.com/ketanBisht/joking-terminal',
    npm: 'https://www.npmjs.com/package/joking-terminal',
    color: '#22C55E',
    icon: Terminal,
  },
];

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'SaaS Products', value: 'saas' },
  { label: 'Games', value: 'game' },
  { label: 'Web3 Apps', value: 'blockchain' },
  { label: 'Tools & Libraries', value: 'tools' },
  { label: 'OSS Library', value: 'library' },
  { label: 'CLI Tools', value: 'cli' },
];

const PROOF_STATS = [
  { num: '10+',   lbl: 'Shipped Products',     sub: 'Live URLs & open-source' },
  { num: '1,200+',lbl: 'npm Downloads',        sub: '@k10_here/brutalistic' },
  { num: 'SIH ’24',lbl: 'National Finalist',   sub: 'IIT (BHU) · Govt. of India' },
  { num: '365d+', lbl: 'DSA Problem Streak',   sub: 'LeetCode & GFG (400d)' },
  { num: '< 24h', lbl: 'Response Time',        sub: 'Daily async updates' },
];

const SERVICES = [
  {
    icon: Code2,
    title: 'Full Stack Web Apps & SaaS',
    desc: 'End-to-end SaaS products, multi-tenant dashboards, auth, payments, and admin panels. I own the full stack — schema to UI — and ship clean, maintainable code.',
    tech: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    timeline: '2 – 4 weeks',
    idealFor: 'Founders & Startups',
    inquiryType: 'Full Stack Web App / SaaS (Freelance)',
    highlight: true,
  },
  {
    icon: Palette,
    title: 'Frontend & Interactive UI',
    desc: 'High-converting landing pages, design systems, and fluid Framer Motion experiences that make your product feel premium and fast.',
    tech: ['React', 'Next.js', 'Framer Motion', 'Tailwind CSS'],
    timeline: '5 – 10 days',
    idealFor: 'Product Launches',
    inquiryType: 'Frontend / Interactive UI (Freelance)',
    highlight: false,
  },
  {
    icon: Server,
    title: 'APIs, Backend & Web3',
    desc: 'Scalable REST APIs, database architecture, Chrome extensions, and Solana/Anchor smart contracts built with production reliability.',
    tech: ['Node.js', 'TypeScript', 'Docker', 'MongoDB', 'Solana'],
    timeline: '1 – 3 weeks',
    idealFor: 'Teams & Integrations',
    inquiryType: 'API / Backend / Web3 System (Freelance)',
    highlight: false,
  },
];

const TECH_STACK = [
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript (ES6+)', 'C++', 'Python', 'SQL', 'Rust'],
  },
  {
    group: 'Frontend & Motion',
    items: ['React 19', 'Next.js 15', 'Tailwind CSS', 'Framer Motion', 'HTML5 / CSS3', 'Vite'],
  },
  {
    group: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'NestJS', 'REST APIs', 'Socket.io', 'JWT / Auth'],
  },
  {
    group: 'Databases & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'Prisma', 'Supabase', 'Docker', 'Vercel / Render'],
  },
  {
    group: 'Web3 & Tooling',
    items: ['Solana', 'Anchor', 'ethers.js', 'IPFS', 'Git / GitHub', 'Postman'],
  },
  {
    group: 'Core CS',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

const ACHIEVEMENTS = [
  {
    badge: 'National Finalist',
    title: 'Smart India Hackathon 2024',
    org: 'Ministry of Education, Govt. of India · IIT (BHU), Varanasi',
    desc: 'Selected among top national teams to build and present a production prototype at the grand finale.',
  },
  {
    badge: '365d + 400d',
    title: 'Consistent DSA & Problem Solving',
    org: 'LeetCode 365-Day Badge · GeeksforGeeks 400-Day POTD Streak',
    desc: 'Strong algorithmic foundation in C++ and problem-solving under time constraints across 24-hour hackathons.',
  },
  {
    badge: '1,200+ Downloads',
    title: 'Open-Source & Community Adoption',
    org: 'npm (@k10_here/brutalistic) & DevDirect',
    desc: 'Published reusable developer tools and UI libraries adopted organically by developers.',
  },
];

const LEADERSHIP = [
  {
    period: 'Dec 2024 – Sep 2025',
    role: 'Data Science Lead',
    company: 'GDG On Campus, Dyal Singh College',
    desc: 'Led technical sessions and data science initiatives for the Google Developer Groups chapter, driving hands-on student learning.',
  },
  {
    period: 'Jan 2024 – Oct 2024',
    role: 'Analytics Associate',
    company: '180 Degrees Consulting, DSC',
    desc: 'Conducted structured research and data-driven analysis with cross-functional teams to deliver client recommendations.',
  },
  {
    period: 'Jun 2023 – Feb 2024',
    role: 'Joint Secretary & Tech Associate',
    company: 'ENSO (Entrepreneurship Society) & The Consulting Club',
    desc: 'Coordinated workshops, competitions, and core technical operations for campus-wide events.',
  },
];

const EDUCATION = [
  {
    period: 'Pursuing',
    degree: 'M.Sc. Computer Science',
    school: 'University of Delhi',
    detail: 'Graduate studies in Computer Science & Systems',
  },
  {
    period: 'Completed · 8.3 CGPA',
    degree: 'B.Sc. (Hons.) Computer Science',
    school: 'University of Delhi',
    detail: 'Core CS: DSA, DBMS, OS, Computer Networks, OOP',
  },
];

const FREELANCE_FAQ = [
  {
    q: 'Do I own 100% of the source code and IP?',
    a: 'Yes, always. Everything is pushed to your GitHub repository (or transferred on handoff) with clean documentation and deployment setup.',
  },
  {
    q: 'How do timelines and progress updates work?',
    a: 'Before we start, you get a clear scope, milestones, and fixed timeline. During the build, I share daily async updates and live preview links so you never have to guess where things stand.',
  },
  {
    q: 'Are you available for full-time SWE / internship roles too?',
    a: 'Yes! Alongside freelance client work, I am open to Full-Stack / Frontend Software Engineer roles and internships where I can ship high-impact products.',
  },
  {
    q: 'How do we get started?',
    a: 'Send a quick message below with what you are building (or the role you are hiring for). I respond within 24 hours with next steps or a quick intro call link.',
  },
];

/* ─── Cursor ─────────────────────────────────────────────────────────────── */
function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hov, setHov] = useState(false);
  const [label, setLabel] = useState('');
  useEffect(() => {
    const mv = e => setPos({ x: e.clientX, y: e.clientY });
    const ov = e => {
      const el = e.target.closest('a,button,input,textarea,select');
      setHov(!!el);
      setLabel(el?.dataset?.cursor || '');
    };
    window.addEventListener('mousemove', mv);
    window.addEventListener('mouseover', ov);
    return () => { window.removeEventListener('mousemove', mv); window.removeEventListener('mouseover', ov); };
  }, []);
  return (
    <>
      <motion.div
        style={{
          position:'fixed', borderRadius:'50%',
          background: hov ? 'rgba(232,168,32,0.15)' : 'var(--amber)',
          border: hov ? '1.5px solid var(--amber)' : 'none',
          pointerEvents:'none', zIndex:9999, top:0, left:0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.55rem', fontWeight: 700, color: 'var(--text)',
          letterSpacing: '0.04em', backdropFilter: hov ? 'blur(4px)' : 'none',
        }}
        animate={{
          width: hov ? 56 : 9, height: hov ? 56 : 9,
          x: pos.x - (hov ? 28 : 4.5),
          y: pos.y - (hov ? 28 : 4.5),
        }}
        transition={{ type:'spring', stiffness:480, damping:30 }}
      >
        {hov && label && <span style={{ whiteSpace:'nowrap', userSelect:'none' }}>{label}</span>}
      </motion.div>
      <motion.div
        style={{ position:'fixed', width:5, height:5, borderRadius:'50%', background:'var(--amber)', pointerEvents:'none', zIndex:10000, top:0, left:0 }}
        animate={{ x:pos.x-2.5, y:pos.y-2.5 }}
        transition={{ type:'spring', stiffness:1000, damping:40 }}
      />
    </>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────────────────── */
function Navbar({ active, theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const scrollTo = id => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-logo" onClick={() => scrollTo('home')}>
          <svg viewBox="0 0 36 36" width="32" height="32" aria-label="Ketan Bisht logo">
            <circle cx="11" cy="18" r="11" fill="var(--text)" />
            <circle cx="25" cy="18" r="11" fill="var(--amber)" />
          </svg>
          <span className="nav-logo-name">KB</span>
        </div>

        <nav className="nav-links">
          {NAV_LABELS.map((lbl, i) => (
            <motion.button
              key={lbl}
              className={`nav-link ${active === SECTIONS[i] ? 'active' : ''}`}
              onClick={() => scrollTo(SECTIONS[i])}
              whileTap={{ scale: 0.95 }}
            >
              {lbl}
            </motion.button>
          ))}
        </nav>

        <div className="nav-right">
          <span className="nav-loc">New Delhi, IN</span>
          <motion.button
            className="nav-hire-btn"
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Let's Talk <ArrowUpRight size={13} />
          </motion.button>
          <motion.button className="nav-theme-btn" onClick={toggleTheme} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.93 }}>
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </motion.button>
          {/* Mobile hamburger */}
          <button className="nav-mobile-toggle" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_LABELS.map((lbl, i) => (
              <button key={lbl} className={`mobile-nav-link ${active === SECTIONS[i] ? 'active' : ''}`} onClick={() => scrollTo(SECTIONS[i])}>
                {lbl}
              </button>
            ))}
            <div className="mobile-drawer-footer">
              <button className="mobile-hire-btn" onClick={() => scrollTo('contact')}>
                Let's Talk <ArrowUpRight size={13} />
              </button>
              <button className="nav-theme-btn" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToContact  = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText('ketan.work30@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-left">

        {/* Editorial eyebrow */}
        <motion.div
          className="hero-eyebrow"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          Full Stack Engineer · Freelance &amp; Full-Time
        </motion.div>

        {/* Name — letter-by-letter flip */}
        <div className="hero-name-row">
          <AnimatedText text="KETAN BISHT" className="hero-name" delay={0.1} />
        </div>

        {/* Tagline */}
        <motion.h1
          className="hero-big"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          i write code<br /><span className="hero-big-accent">that works.</span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          Full Stack Developer &amp; M.Sc. CS student at University of Delhi. I ship production SaaS apps,
          1,200+ download npm packages, and interactive web experiences — built for users, founders, and engineering teams.
        </motion.p>

        {/* Magnetic CTAs */}
        <motion.div
          className="hero-ctas"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.82 }}
        >
          <MagneticBtn className="hero-cta-primary" onClick={scrollToProjects} data-cursor="View">
            See My Projects <ArrowUpRight size={16} />
          </MagneticBtn>
          <MagneticBtn className="hero-cta-secondary" onClick={scrollToContact} data-cursor="Chat">
            Hire / Book a Call
          </MagneticBtn>
          <a
            href="/ketan_resume.pdf"
            download="Ketan_Bisht_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-secondary"
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            data-cursor="Download"
          >
            <Download size={15} /> Resume
          </a>
          <button
            type="button"
            className="hero-copy-btn"
            onClick={copyEmail}
            title="Copy ketan.work30@gmail.com"
          >
            {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Email</>}
          </button>
        </motion.div>

        {/* Perks block */}
        <motion.div
          className="hero-perks-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95 }}
        >
          <div className="hero-perks-title">For Founders &amp; Engineering Teams</div>
          <div className="hero-perks-grid">
            {[
              { icon: Zap,           text: 'Idea-to-production ownership' },
              { icon: Trophy,        text: 'Smart India Hackathon ’24 Finalist' },
              { icon: CheckCircle,   text: '10+ live, verifiable products' },
              { icon: MessageSquare, text: 'Daily updates & <24h replies' },
            ].map(({ icon: Icon, text }, i) => (
              <motion.div
                key={i} className="hero-perk-item"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.05 + i * 0.07, duration: 0.45 }}
              >
                <div className="hero-perk-icon"><Icon size={14} strokeWidth={2} /></div>
                <span>{text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Socials */}
        <motion.div
          className="hero-socials"
          variants={staggerFast}
          initial="hidden"
          animate="show"
        >
          {SOCIALS.map(({ label, Icon, href, tip }) => (
            <motion.a
              key={label} href={href}
              className="hero-social-btn"
              target="_blank" rel="noreferrer"
              title={tip}
              variants={fadeUp(0.85)}
              whileHover={{ y: -4, boxShadow: '0 6px 20px rgba(232,168,32,0.22)' }}
              whileTap={{ scale: 0.93 }}
            >
              <Icon size={15} />
              <span>{label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Right — Clean Developer Profile Card */}
      <div className="hero-right">
        <motion.div
          className="hero-bento-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Portrait container — clean, unobstructed */}
          <div className="bento-photo-wrap">
            <img src="/ketan.jpg" alt="Ketan Bisht" className="bento-photo-img" />
          </div>

          {/* Identity row */}
          <div className="bento-identity">
            <div>
              <div className="bento-name">Ketan Bisht</div>
              <div className="bento-role">Full Stack Developer · M.Sc. CS, DU</div>
            </div>
            <span className="bento-loc">IN · Remote</span>
          </div>

          {/* Clean code snippet block (below photo, never overlapping) */}
          <div className="bento-code-box">
            <div className="bento-code-bar">
              <div className="ide-dots">
                <span className="ide-dot ide-dot-red" />
                <span className="ide-dot ide-dot-yellow" />
                <span className="ide-dot ide-dot-green" />
              </div>
              <span className="ide-filename">profile.ts</span>
            </div>
            <div className="bento-code-body">
              <div className="ide-code-line">
                <span className="ide-ln">1</span>
                <span className="ide-kw">const</span>{' '}
                <span className="ide-var">focus</span>{' '}
                <span className="ide-op">=</span>{' '}
                <span className="ide-str">["Full Stack", "Backend", "SaaS", "Web3"]</span>;
              </div>
              <div className="ide-code-line">
                <span className="ide-ln">2</span>
                <span className="ide-kw">const</span>{' '}
                <span className="ide-var">shipped</span>{' '}
                <span className="ide-op">=</span>{' '}
                <span className="ide-bool">10</span>
                <span className="ide-op">+</span>{' '}
                <span className="ide-prop">products</span>;
              </div>
            </div>
          </div>

          {/* Stack strip */}
          <div className="bento-stack">
            {['React', 'Next.js', 'Node.js', 'PostgreSQL', 'TypeScript', 'Solana'].map(t => (
              <span key={t} className="bento-stack-chip">{t}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Proof Strip ────────────────────────────────────────────────────────── */
function ProofStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <section className="proof-strip" ref={ref}>
      <div className="proof-strip-inner">
        {PROOF_STATS.map((item, i) => (
          <motion.div
            key={item.lbl}
            className="proof-item"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
          >
            <div className="proof-num">{item.num}</div>
            <div className="proof-lbl">{item.lbl}</div>
            <div className="proof-sub">{item.sub}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── Projects (the star) ────────────────────────────────────────────────── */
function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const visible = PROJECTS.filter(p =>
    filter === 'all' || p.category === filter
  );

  return (
    <section id="projects" className="section projects-section" ref={ref}>
      <div className="section-inner">
        <motion.span className="sec-eyebrow" variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          My Work
        </motion.span>

        <div className="proj-head-row">
          <motion.h2 className="sec-big" style={{ marginBottom: 0 }} variants={fadeUp(0.06)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            projects.
          </motion.h2>
          <motion.div className="proj-head-meta" variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <p className="proj-head-desc">
              Real projects — built and shipped by me. Each one has a GitHub link so you can read the actual code.
            </p>
            <a href="https://github.com/ketanbisht" target="_blank" rel="noreferrer" className="proj-github-link">
              <GithubIcon size={14} /> View all on GitHub <ArrowUpRight size={13} />
            </a>
          </motion.div>
        </div>

        {/* Filter pills */}
        <motion.div className="proj-filter" variants={fadeUp(0.12)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          {FILTERS.map(f => (
            <button
              key={f.value}
              className={`pf-pill ${filter === f.value ? 'active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Featured projects — large cards */}
        <div className="proj-featured-row">
          <AnimatePresence mode="popLayout">
            {visible.filter(p => p.featured).map((p, i) => (
              <motion.div
                key={p.id}
                className="proj-card-featured"
                style={{ '--proj-color': p.color }}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                {/* Card top accent bar */}
                <div className="pfcard-accent" />

                <div className="pfcard-inner">
                  <div className="pfcard-left">
                    <div className="pfcard-icon-row">
                      {(() => { const ProjIcon = p.icon; return <div className="pfcard-icon-box" style={{ color: p.color }}><ProjIcon size={20} strokeWidth={1.75} /></div>; })()}
                      <span className="pfcard-category">{
                          p.category === 'saas' ? 'SaaS Product' :
                          p.category === 'blockchain' ? 'Blockchain' :
                          p.category === 'game' ? 'Game' :
                          p.category === 'library' ? 'OSS Library' :
                          p.category === 'cli' ? 'CLI Tool' : 'Tool'
                        }</span>
                    </div>
                    <div className="pfcard-name">{p.name}</div>
                    <div className="pfcard-tagline">{p.tagline}</div>
                    {p.metrics && (
                      <div className="pfcard-metrics">
                        {p.metrics.map(m => (
                          <span key={m} className="pfcard-metric-pill">{m}</span>
                        ))}
                      </div>
                    )}
                    <p className="pfcard-desc">{p.desc}</p>

                    {/* Challenge / Solution */}
                    <div className="pfcard-cs">
                      <div className="pfcard-cs-block">
                        <div className="pfcard-cs-label">Challenge</div>
                        <p className="pfcard-cs-text">{p.challenge}</p>
                      </div>
                      <div className="pfcard-cs-block">
                        <div className="pfcard-cs-label solution">Solution</div>
                        <p className="pfcard-cs-text">{p.solution}</p>
                      </div>
                    </div>

                    <div className="pfcard-tech">
                      {p.tech.map(t => <span key={t} className="pfcard-chip">{t}</span>)}
                    </div>

                    <div className="pfcard-links-mobile">
                      {p.github && (
                        <a href={p.github} className="pfcard-link-btn" target="_blank" rel="noreferrer">
                          <GithubIcon size={15} /> View Code
                        </a>
                      )}
                      {p.live && (
                        <a href={p.live} className="pfcard-link-btn pfcard-link-live" target="_blank" rel="noreferrer">
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      {p.npm && (
                        <a href={p.npm} className="pfcard-link-btn" target="_blank" rel="noreferrer">
                          <Layers size={14} /> npm Package
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="pfcard-right">
                    <div className="pfcard-links">
                      {p.github && (
                        <motion.a href={p.github} className="pfcard-link-btn" target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
                          <GithubIcon size={15} /> View Code
                        </motion.a>
                      )}
                      {p.live && (
                        <motion.a href={p.live} className="pfcard-link-btn pfcard-link-live" target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
                          <ExternalLink size={14} /> Live Demo
                        </motion.a>
                      )}
                      {p.npm && (
                        <motion.a href={p.npm} className="pfcard-link-btn" target="_blank" rel="noreferrer" whileHover={{ y: -2 }}>
                          <Layers size={14} /> npm Package
                        </motion.a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Non-featured projects — compact cards */}
        {visible.filter(p => !p.featured).length > 0 && (
          <div className="proj-grid">
            <AnimatePresence mode="popLayout">
              {visible.filter(p => !p.featured).map((p, i) => (
                <motion.div
                  key={p.id}
                  className={`proj-card ${expanded === p.id ? 'expanded' : ''}`}
                  style={{ '--proj-color': p.color }}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                >
                  <div className="proj-card-accent" />
                  <div className="proj-card-top">
                    {(() => { const ProjIcon = p.icon; return <div className="proj-card-icon-box" style={{ color: p.color }}><ProjIcon size={18} strokeWidth={1.75} /></div>; })()}
                    <span className="proj-card-cat-badge">{
                      p.category === 'saas' ? 'SaaS' :
                      p.category === 'blockchain' ? 'Blockchain' :
                      p.category === 'game' ? 'Game' :
                      p.category === 'library' ? 'OSS Library' :
                      p.category === 'cli' ? 'CLI Tool' : 'Tool'
                    }</span>
                  </div>
                  <div className="proj-card-name">{p.name}</div>
                  <div className="proj-card-tagline">{p.tagline}</div>
                  <p className="proj-card-desc">{p.desc}</p>

                  {/* Expandable detail */}
                  <AnimatePresence>
                    {expanded === p.id && (
                      <motion.div
                        className="proj-card-detail"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="proj-cs-label">Challenge</div>
                        <p className="proj-cs-text">{p.challenge}</p>
                        <div className="proj-cs-label solution">Solution</div>
                        <p className="proj-cs-text">{p.solution}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <button
                    className="proj-expand-btn"
                    onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  >
                    {expanded === p.id ? 'Less detail ↑' : 'More detail ↓'}
                  </button>

                  <div className="proj-card-tech">
                    {p.tech.map(t => <span key={t} className="proj-tech-chip">{t}</span>)}
                  </div>

                  <div className="proj-card-footer">
                    {p.github && (
                      <motion.a href={p.github} className="proj-ic-btn" target="_blank" rel="noreferrer" whileHover={{ scale: 1.08 }} title="View Code on GitHub">
                        <GithubIcon size={13} />
                      </motion.a>
                    )}
                    {p.live && (
                      <motion.a href={p.live} className="proj-ic-btn" target="_blank" rel="noreferrer" whileHover={{ scale: 1.08 }} title="Live Demo">
                        <ExternalLink size={12} />
                      </motion.a>
                    )}
                    {p.npm && (
                      <motion.a href={p.npm} className="proj-ic-btn" target="_blank" rel="noreferrer" whileHover={{ scale: 1.08 }} title="npm / Chrome Store">
                        <span style={{ fontSize: '0.6rem', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1 }}>PKG</span>
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Services ───────────────────────────────────────────────────────────── */
function Services({ onSelectService }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="services" className="section services-section" ref={ref}>
      <div className="section-inner">
        <motion.span className="sec-eyebrow" variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>What I Can Build</motion.span>
        <div className="services-head-row">
          <motion.h2 className="sec-big" style={{ marginBottom: 0 }} variants={fadeUp(0.06)} initial="hidden" animate={inView ? 'show' : 'hidden'}>services.</motion.h2>
          <motion.p className="services-sub" variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            I work across the full product lifecycle — from architecture and UI to deployment. Clear scope, daily updates, and zero hand-off friction.
          </motion.p>
        </div>

        <motion.div className="services-grid" variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                className={`service-card ${s.highlight ? 'service-card-featured' : ''}`}
                variants={fadeUp(0.08 * i)}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <div className="service-card-top">
                  <div className={`service-icon ${s.highlight ? 'service-icon-featured' : ''}`}>
                    <Icon size={20} strokeWidth={1.75} />
                  </div>
                  <div className="service-meta-pills">
                    <span className="service-meta-pill"><Clock size={11} /> {s.timeline}</span>
                    <span className="service-meta-pill">{s.idealFor}</span>
                  </div>
                </div>
                <div className="service-card-title">{s.title}</div>
                <p className="service-card-desc">{s.desc}</p>
                <div className="service-tech-wrap">
                  {s.tech.map(t => <span key={t} className="service-tech-chip">{t}</span>)}
                </div>
                <motion.button
                  type="button"
                  className="service-cta-btn"
                  onClick={() => {
                    onSelectService?.(s.inquiryType);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  whileHover={{ x: 4 }}
                >
                  Discuss your project <ChevronRight size={14} />
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Process */}
        <motion.div className="process-strip" variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          {[
            { step: '01', label: 'You share the goal', icon: MessageSquare },
            { step: '02', label: 'Scope & timeline in 24h', icon: CheckCircle },
            { step: '03', label: 'Daily builds & previews', icon: Zap },
            { step: '04', label: 'Launch + full code handoff', icon: Shield },
          ].map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="process-step">
                <div className="process-step-num">{p.step}</div>
                <Icon size={15} strokeWidth={1.75} className="process-step-icon" />
                <span className="process-step-label">{p.label}</span>
                {i < 3 && <div className="process-arrow">→</div>}
              </div>
            );
          })}
        </motion.div>

        {/* Freelance & Hiring FAQ */}
        <motion.div className="faq-wrap" variants={fadeUp(0.35)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <div className="faq-head">Common Questions</div>
          <div className="faq-grid">
            {FREELANCE_FAQ.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={16} className={`faq-chevron ${isOpen ? 'rotated' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-a-wrap"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="faq-a">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── About ──────────────────────────────────────────────────────────────── */
function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const tags = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'MongoDB', 'Tailwind CSS', 'Framer Motion', 'C++ / DSA', 'Rust', 'Solana', 'Docker'];

  return (
    <section id="about" className="section" ref={ref}>
      <div className="section-inner">
        <motion.div className="about-grid" variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <div>
            <motion.span className="sec-eyebrow" variants={fadeUp(0)}>Who I Am</motion.span>
            <motion.h2 className="sec-big" variants={fadeUp(0.06)}>about<br />me.</motion.h2>
            <motion.p className="about-bio" variants={fadeUp(0.1)}>
              I'm <strong>Ketan Bisht</strong>, a Full Stack Developer and M.Sc. Computer Science student at the <strong>University of Delhi</strong> (B.Sc. Hons CS, 8.3 CGPA).
              I learned by shipping real products — multi-tenant SaaS, npm UI libraries, Chrome extensions, and Solana dApps.
            </motion.p>
            <motion.p className="about-bio" variants={fadeUp(0.14)}>
              Whether I'm joining an engineering team or partnering with a founder on a freelance build,
              I pair strong <strong>Data Structures &amp; Algorithms</strong> fundamentals (365-day LeetCode badge, SIH ’24 Finalist) with an obsession for clean UI and reliable shipping.
            </motion.p>
            <motion.p className="about-bio" variants={fadeUp(0.18)} style={{ marginBottom: '1.75rem' }}>
              I care about maintainable architecture, honest timelines, and software that feels effortless to use.
            </motion.p>
            <motion.div variants={fadeUp(0.2)}>
              {tags.map(t => <span key={t} className="about-tag">{t}</span>)}
            </motion.div>
          </div>

          <div>
            <motion.div className="about-stats" variants={stagger}>
              <motion.div className="about-stat-block" variants={fadeUp(0.08)}>
                <div className="asb-main-num" style={{ fontSize: '1.5rem', letterSpacing: '-0.02em' }}>SIH ’24</div>
                <div className="asb-main-info">
                  <span className="asb-main-lbl">National Finalist · IIT (BHU)</span>
                  <span className="asb-main-desc">Smart India Hackathon — Ministry of Education, Govt. of India</span>
                </div>
              </motion.div>
              {[
                { n: '1,200+', lbl: 'npm Downloads' },
                { n: '8.3',    lbl: 'DU CS CGPA' },
                { n: '365d',   lbl: 'LeetCode Streak' },
                { n: '400d',   lbl: 'GFG POTD Streak' },
              ].map((s, i) => (
                <motion.div key={i} className="about-stat-block" variants={fadeUp(0.12 + i * 0.06)}>
                  <span className="asb-num">{s.n}</span>
                  <span className="asb-lbl">{s.lbl}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Skills & Credentials ───────────────────────────────────────────────── */
function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section skills-section" ref={ref}>
      <div className="section-inner">
        <motion.span className="sec-eyebrow" variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>Credentials &amp; Stack</motion.span>
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem', marginBottom:'2rem' }}>
          <motion.h2 className="sec-big" style={{ marginBottom:0 }} variants={fadeUp(0.06)} initial="hidden" animate={inView ? 'show' : 'hidden'}>skills &amp;<br />resume.</motion.h2>
          <motion.a
            href="/ketan_resume.pdf"
            download="Ketan_Bisht_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="download-cv-btn"
            style={{ marginBottom: 0 }}
            variants={fadeUp(0.08)}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            whileHover={{ y: -2 }}
          >
            <Download size={14} />
            Download CV (PDF)
          </motion.a>
        </div>

        {/* Categorized Tech Stack — Recruiter-friendly (no arbitrary % bars) */}
        <motion.div className="stack-grid" variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          {TECH_STACK.map((cat, i) => (
            <motion.div key={cat.group} className="stack-card" variants={fadeUp(0.05 * i)}>
              <div className="stack-card-head">{cat.group}</div>
              <div className="stack-chips">
                {cat.items.map(item => (
                  <span key={item} className="stack-chip">{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div className="ach-section" variants={fadeUp(0.15)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <div className="skills-col-head" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={13} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }} />
            Achievements &amp; Highlights
          </div>
          <div className="ach-grid">
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} className="ach-card">
                <span className="ach-badge">{a.badge}</span>
                <div className="ach-title">{a.title}</div>
                <div className="ach-org">{a.org}</div>
                <p className="ach-desc">{a.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Leadership + Education */}
        <div className="skills-cols" style={{ marginTop: '3.5rem' }}>
          <motion.div variants={fadeUp(0.12)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <div className="skills-col-head">
              <Users size={13} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }} />
              Leadership &amp; Campus Involvement
            </div>
            <div className="exp-list">
              {LEADERSHIP.map((e, i) => (
                <motion.div key={i} className="exp-item" variants={fadeUp(0.08 * i)}>
                  <div className="exp-period">{e.period}</div>
                  <div className="exp-role">{e.role}</div>
                  <div className="exp-company">{e.company}</div>
                  <div className="exp-desc">{e.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp(0.16)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <div className="skills-col-head">
              <GraduationCap size={13} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px' }} />
              Education
            </div>
            <div className="exp-list">
              {EDUCATION.map((ed, i) => (
                <motion.div key={i} className="exp-item" variants={fadeUp(0.08 * i)}>
                  <div className="exp-period">{ed.period}</div>
                  <div className="exp-role">{ed.degree}</div>
                  <div className="exp-company">{ed.school}</div>
                  <div className="exp-desc">{ed.detail}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────────────────────── */
function ContactForm({ inView, prefillType }) {
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (prefillType) {
      setForm(f => ({ ...f, type: prefillType }));
    }
  }, [prefillType]);

  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }));

  const onSubmit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry from ${form.name}`);
    const body = encodeURIComponent(
`Hi Ketan,

Here are my project details:

Name:         ${form.name}
Email:        ${form.email}
Project Type: ${form.type || 'Not specified'}
Budget:       ${form.budget || 'Not specified'}

Project Description:
${form.message}

---
Sent via portfolio contact form`
    );
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = `mailto:ketan.work30@gmail.com?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&to=ketan.work30@gmail.com&su=${subject}&body=${body}`, '_blank');
    }
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: '', email: '', type: '', budget: '', message: '' }); }, 6000);
  };

  return (
    <motion.form className="c-form" onSubmit={onSubmit} variants={fadeUp(0.14)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
      <div className="c-form-row">
        <div className="c-group">
          <label className="c-label">Your Name</label>
          <input className="c-input" placeholder="enter your name" value={form.name} onChange={set('name')} required />
        </div>
        <div className="c-group">
          <label className="c-label">Email</label>
          <input type="email" className="c-input" placeholder="you@company.com" value={form.email} onChange={set('email')} required />
        </div>
      </div>
      <div className="c-group">
        <label className="c-label">Inquiry Type</label>
        <select className="c-input c-select" value={form.type} onChange={set('type')}>
          <option value="">What are you reaching out about?</option>
          <option>Full Stack Web App / SaaS (Freelance)</option>
          <option>Frontend / Interactive UI (Freelance)</option>
          <option>API / Backend / Web3 System (Freelance)</option>
          <option>Full-Time / Internship Role (Recruiter)</option>
          <option>Something else</option>
        </select>
      </div>
      <div className="c-group">
        <label className="c-label">Budget Range / Compensation</label>
        <select className="c-input c-select" value={form.budget} onChange={set('budget')}>
          <option value="">Expected Budget or Role Type</option>
          <option>Full-Time / Internship Role</option>
          <option>Under $150</option>
          <option>$150 – $300</option>
          <option>$300 – $600</option>
          <option>$600 – $1,200</option>
          <option>$1,200+</option>
          <option>To be discussed</option>
        </select>
      </div>
      <div className="c-group">
        <label className="c-label">Describe your project</label>
        <textarea className="c-textarea" rows={5} placeholder="What do you want to build? What's the problem it solves? Any timeline in mind?" value={form.message} onChange={set('message')} required />
      </div>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" className="c-success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            ✓ Gmail opened! I'll reply within 24 hours.
          </motion.div>
        ) : (
          <motion.button key="sub" type="submit" className="c-submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Send size={14} /> Send Message
          </motion.button>
        )}
      </AnimatePresence>
    </motion.form>
  );
}

function Contact({ prefillType }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="section contact-section" ref={ref}>
      <div className="section-inner">
        <motion.span className="sec-eyebrow" variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>Get In Touch</motion.span>
        <motion.h2 className="sec-big" variants={fadeUp(0.06)} initial="hidden" animate={inView ? 'show' : 'hidden'}>let's build<br />something.</motion.h2>

        <div className="contact-grid">
          <motion.div variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <p className="contact-desc">
              Looking to hire a Full Stack Engineer or ship a freelance product? Whether it's a full-time role,
              an MVP, or an interactive web app — let's talk. I reply within 24 hours.
            </p>

            {/* Dual-audience callout */}
            <div className="first-client-box">
              <div className="fcb-title">
                <Briefcase size={14} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: '-2px', color: 'var(--amber)' }} />
                Freelance &amp; Hiring Availability
              </div>
              <p className="fcb-desc">
                For <strong>freelance clients</strong>: I'm currently taking 1 more intro-rate project in exchange for a detailed testimonial.
                For <strong>recruiters</strong>: open to Full-Stack / Frontend SWE roles &amp; internships — resume available above.
              </p>
              <div className="fcb-spots">
                <span className="spot taken" />
                <span className="spot taken" />
                <span className="spot open" />
                <span className="fcb-spots-txt">1 intro freelance slot remaining · Open to SWE roles</span>
              </div>
            </div>

            <div className="contact-links">
              {[
                { Icon: GithubIcon,   label: 'GitHub',    handle: '@ketanbisht',           href: 'https://github.com/ketanbisht' },
                { Icon: LinkedinIcon, label: 'LinkedIn',  handle: 'Ketan Bisht',           href: 'https://www.linkedin.com/in/ketan-bisht-4b782b25b/' },
                { Icon: XIcon,        label: 'X',         handle: '@k10ishere',           href: 'https://x.com/k10ishere' },
                { Icon: Mail,         label: 'Email',     handle: 'ketan.work30@gmail.com', href: 'mailto:ketan.work30@gmail.com' },
              ].map(({ Icon, label, handle, href }, i) => (
                <motion.a key={i} href={href} className="csoc-item" target="_blank" rel="noreferrer" whileHover={{ x: 5 }}>
                  <div className="csoc-ic"><Icon size={14}/></div>
                  <div className="csoc-info">
                    <span className="csoc-name">{label}</span>
                    <span className="csoc-handle">{handle}</span>
                  </div>
                  <ArrowUpRight size={13} style={{ marginLeft: 'auto', opacity: 0.4 }} />
                </motion.a>
              ))}
            </div>
          </motion.div>
          <ContactForm inView={inView} prefillType={prefillType} />
        </div>
      </div>
    </section>
  );
}


/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="footer">
      <div className="footer-left">
        <span className="footer-brand">Ketan Bisht</span>
        <span className="footer-loc">New Delhi, IN · ketan.work30@gmail.com</span>
      </div>
      <div className="footer-links">
        {['projects','services','contact'].map(s => (
          <button key={s} className="footer-link" onClick={() => scrollTo(s)}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      <span className="footer-copy">Built with React & Framer Motion · {new Date().getFullYear()}</span>
    </footer>
  );
}

/* ─── App ────────────────────────────────────────────────────────────────── */
export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('kb-theme') || 'light');
  const [active, setActive] = useState('home');
  const [prefillType, setPrefillType] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('kb-theme', theme);
  }, [theme]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.25 }
    );
    SECTIONS.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <Cursor />
      <Navbar active={active} theme={theme} toggleTheme={() => setTheme(t => t === 'light' ? 'dark' : 'light')} />
      <Hero />
      <ProofStrip />
      <Projects />
      <Services onSelectService={setPrefillType} />
      <About />
      <Skills />
      <Contact prefillType={prefillType} />
      <Footer />
    </>
  );
}
