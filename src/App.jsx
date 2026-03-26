import { useState, useEffect, useRef } from "react";

const PHOTO_URL = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop&crop=face";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&family=Cabinet+Grotesk:wght@400;500;700;900&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0a0a0a; --surface: #111111; --surface2: #181818; --border: #222222;
    --text: #f0ede6; --muted: #6b6860; --accent: #e8c547; --accent2: #ff6b35; --accent3: #4ecdc4;
    --font-display: 'Syne', sans-serif; --font-mono: 'DM Mono', monospace; --font-body: 'Cabinet Grotesk', sans-serif;
  }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); overflow-x: hidden; cursor: none; }
  .cursor { width: 12px; height: 12px; background: var(--accent); border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; mix-blend-mode: difference; }
  .cursor-follower { width: 40px; height: 40px; border: 1px solid rgba(232,197,71,0.4); border-radius: 50%; position: fixed; pointer-events: none; z-index: 9998; transition: all 0.3s ease; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: var(--bg); } ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

  nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 20px 60px; display: flex; align-items: center; justify-content: space-between; backdrop-filter: blur(20px); background: rgba(10,10,10,0.85); border-bottom: 1px solid var(--border); }
  .nav-logo { font-family: var(--font-display); font-weight: 800; font-size: 1.2rem; letter-spacing: -0.02em; color: var(--text); text-decoration: none; }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 40px; list-style: none; }
  .nav-links a { font-family: var(--font-mono); font-size: 0.8rem; color: var(--muted); text-decoration: none; letter-spacing: 0.1em; text-transform: uppercase; transition: color 0.2s; position: relative; }
  .nav-links a::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 0; height: 1px; background: var(--accent); transition: width 0.3s ease; }
  .nav-links a:hover { color: var(--accent); } .nav-links a:hover::after { width: 100%; }
  .nav-cta { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--bg); background: var(--accent); border: none; padding: 10px 22px; cursor: none; transition: all 0.2s; text-decoration: none; font-weight: 500; }
  .nav-cta:hover { background: var(--text); }

  .hero { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 120px 60px 80px; position: relative; overflow: hidden; gap: 60px; }
  .hero-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px); background-size: 60px 60px; opacity: 0.25; }
  .orb { position: absolute; border-radius: 50%; pointer-events: none; }
  .orb-1 { width: 400px; height: 400px; background: radial-gradient(circle, rgba(232,197,71,0.08) 0%, transparent 70%); top: -100px; right: -100px; animation: floatOrb 8s ease-in-out infinite; }
  .orb-2 { width: 300px; height: 300px; background: radial-gradient(circle, rgba(78,205,196,0.06) 0%, transparent 70%); bottom: 100px; left: -50px; animation: floatOrb 11s ease-in-out infinite reverse; }

  .hero-left { position: relative; z-index: 1; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 32px; opacity: 0; animation: fadeUp 0.8s ease 0.2s forwards; }
  .hero-tag::before { content: ''; width: 24px; height: 1px; background: var(--accent); }
  .hero-name { font-family: var(--font-display); font-size: clamp(3.5rem, 6.5vw, 7rem); font-weight: 800; line-height: 0.95; letter-spacing: -0.04em; margin-bottom: 10px; opacity: 0; animation: fadeUp 0.8s ease 0.4s forwards; }
  .hero-name .outline { color: transparent; -webkit-text-stroke: 1px rgba(240,237,230,0.22); display: block; }
  .hero-name .aw { color: var(--accent); }
  .hero-sub { font-family: var(--font-mono); font-size: 0.88rem; color: var(--muted); letter-spacing: 0.08em; margin-bottom: 30px; opacity: 0; animation: fadeUp 0.8s ease 0.55s forwards; }
  .hero-desc { max-width: 400px; font-size: 1rem; line-height: 1.7; color: rgba(240,237,230,0.6); margin-bottom: 44px; opacity: 0; animation: fadeUp 0.8s ease 0.65s forwards; }
  .hero-actions { display: flex; gap: 16px; align-items: center; opacity: 0; animation: fadeUp 0.8s ease 0.8s forwards; }

  .btn-primary { font-family: var(--font-mono); font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--bg); background: var(--accent); border: none; padding: 14px 32px; cursor: none; transition: all 0.25s; text-decoration: none; display: inline-block; font-weight: 500; position: relative; overflow: hidden; }
  .btn-primary::before { content: ''; position: absolute; inset: 0; background: var(--accent2); transform: translateX(-100%); transition: transform 0.3s ease; }
  .btn-primary:hover::before { transform: translateX(0); }
  .btn-primary span { position: relative; z-index: 1; }
  .btn-outline { font-family: var(--font-mono); font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text); background: transparent; border: 1px solid var(--border); padding: 14px 32px; cursor: none; transition: all 0.25s; text-decoration: none; display: inline-block; }
  .btn-outline:hover { border-color: var(--accent); color: var(--accent); }

  .hero-right { position: relative; z-index: 1; opacity: 0; animation: fadeLeft 1s ease 0.6s forwards; display: flex; justify-content: center; }
  .photo-frame { position: relative; width: 360px; height: 440px; }
  .photo-frame::before { content: ''; position: absolute; top: 18px; left: 18px; right: -18px; bottom: -18px; border: 1px solid var(--accent); z-index: 0; opacity: 0.6; }
  .photo-frame img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; display: block; filter: grayscale(15%); }
  .photo-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,10,0.5) 0%, transparent 55%); z-index: 2; }
  .photo-badge { position: absolute; bottom: -16px; left: -16px; z-index: 10; background: var(--accent); color: var(--bg); font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 12px 18px; font-weight: 500; line-height: 1.5; }
  .photo-tag { position: absolute; top: 20px; right: -16px; z-index: 10; background: var(--surface); border: 1px solid var(--border); font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.1em; color: var(--muted); padding: 8px 14px; }
  .avail-dot { width: 7px; height: 7px; background: #4ade80; border-radius: 50%; display: inline-block; margin-right: 6px; animation: pulse 2s ease-in-out infinite; }

  .hero-stats-row { grid-column: 1 / -1; display: flex; gap: 0; border-top: 1px solid var(--border); padding-top: 40px; opacity: 0; animation: fadeUp 0.8s ease 1.0s forwards; }
  .stat-item { flex: 1; padding: 0 40px 0 0; border-right: 1px solid var(--border); }
  .stat-item:first-child { padding-left: 0; } .stat-item:last-child { border-right: none; }
  .stat-num { font-family: var(--font-display); font-size: 2.8rem; font-weight: 800; line-height: 1; color: var(--accent); }
  .stat-label { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-top: 6px; }

  .marquee-wrap { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 16px 0; overflow: hidden; background: var(--surface); }
  .marquee-track { display: flex; gap: 60px; white-space: nowrap; animation: marquee 24s linear infinite; }
  .marquee-item { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--muted); display: flex; align-items: center; gap: 16px; flex-shrink: 0; }
  .marquee-item .dot { width: 4px; height: 4px; border-radius: 50%; background: var(--accent); flex-shrink: 0; }

  section { padding: 120px 60px; }
  .section-header { margin-bottom: 72px; }
  .section-num { font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--accent); margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
  .section-num::after { content: ''; flex: 1; max-width: 60px; height: 1px; background: var(--accent); }
  .section-title { font-family: var(--font-display); font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 800; line-height: 1; letter-spacing: -0.03em; }

  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; max-width: 1200px; margin: 0 auto; }
  .about-text p { font-size: 1.05rem; line-height: 1.8; color: rgba(240,237,230,0.65); margin-bottom: 20px; }
  .about-text p strong { color: var(--text); }
  .skills-grid { display: flex; flex-direction: column; gap: 28px; }
  .skill-group-label { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--accent); margin-bottom: 12px; }
  .skill-pills { display: flex; flex-wrap: wrap; gap: 8px; }
  .tech-pill { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 0.75rem; padding: 7px 14px; border: 1px solid var(--border); color: var(--muted); transition: all 0.2s; letter-spacing: 0.05em; cursor: none; }
  .tech-pill:hover { border-color: var(--accent); color: var(--accent); background: rgba(232,197,71,0.05); }
  .tech-pill img { width: 16px; height: 16px; object-fit: contain; filter: grayscale(70%) brightness(1.3); transition: filter 0.2s; }
  .tech-pill:hover img { filter: grayscale(0%) brightness(1); }

  .experience { background: var(--surface); }
  .exp-container { max-width: 1200px; margin: 0 auto; }
  .exp-item { display: grid; grid-template-columns: 1fr 3fr; gap: 60px; padding: 48px 0; border-bottom: 1px solid var(--border); }
  .exp-item:first-child { padding-top: 0; } .exp-item:last-child { border-bottom: none; padding-bottom: 0; }
  .exp-role { font-family: var(--font-display); font-size: 1.4rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px; }
  .exp-company { font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 6px; }
  .exp-period { font-family: var(--font-mono); font-size: 0.75rem; color: var(--muted); }
  .exp-tech { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
  .tech-tag { font-family: var(--font-mono); font-size: 0.7rem; padding: 4px 10px; background: rgba(232,197,71,0.08); color: var(--accent); border: 1px solid rgba(232,197,71,0.2); letter-spacing: 0.08em; }
  .exp-bullets { list-style: none; }
  .exp-bullets li { font-size: 0.95rem; line-height: 1.7; color: rgba(240,237,230,0.6); padding: 5px 0 5px 20px; position: relative; }
  .exp-bullets li::before { content: '—'; position: absolute; left: 0; color: var(--accent2); font-size: 0.8rem; }

  .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 2px; max-width: 1200px; margin: 0 auto; }
  .project-card { background: var(--surface); border: 1px solid var(--border); position: relative; overflow: hidden; transition: all 0.35s cubic-bezier(0.23,1,0.32,1); cursor: none; }
  .project-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, var(--accent), var(--accent2)); transform: scaleX(0); transform-origin: left; transition: transform 0.4s ease; z-index: 2; }
  .project-card:hover { background: var(--surface2); transform: translateY(-4px); box-shadow: 0 20px 60px rgba(0,0,0,0.4); }
  .project-card:hover::before { transform: scaleX(1); }
  .project-mockup { width: 100%; height: 200px; background: var(--surface2); overflow: hidden; border-bottom: 1px solid var(--border); }
  .project-mockup svg { width: 100%; height: 100%; }
  .project-body { padding: 32px; }
  .project-num { font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); letter-spacing: 0.15em; margin-bottom: 14px; }
  .project-title { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 12px; transition: color 0.2s; }
  .project-card:hover .project-title { color: var(--accent); }
  .project-desc { font-size: 0.88rem; line-height: 1.7; color: rgba(240,237,230,0.5); margin-bottom: 24px; }
  .project-stack { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 22px; }
  .stack-item { font-family: var(--font-mono); font-size: 0.68rem; color: var(--muted); letter-spacing: 0.08em; }
  .stack-item:not(:last-child)::after { content: ' ·'; margin-left: 6px; }
  .project-arrow { display: inline-flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); transition: all 0.2s; }
  .project-card:hover .project-arrow { color: var(--accent); gap: 14px; }

  .education { background: var(--surface); }
  .edu-card { display: flex; gap: 60px; align-items: center; padding: 60px; border: 1px solid var(--border); position: relative; overflow: hidden; max-width: 1200px; margin: 0 auto; }
  .edu-card::after { content: 'CSE'; position: absolute; right: -20px; top: 50%; transform: translateY(-50%); font-family: var(--font-display); font-size: 8rem; font-weight: 800; color: rgba(232,197,71,0.04); pointer-events: none; }
  .edu-year { font-family: var(--font-display); font-size: 4rem; font-weight: 800; color: var(--accent); line-height: 1; flex-shrink: 0; }
  .edu-degree { font-family: var(--font-display); font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px; }
  .edu-school { font-family: var(--font-mono); font-size: 0.85rem; color: var(--muted); letter-spacing: 0.08em; margin-bottom: 20px; }
  .edu-cgpa { display: inline-flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 0.8rem; letter-spacing: 0.1em; color: var(--accent); border: 1px solid rgba(232,197,71,0.3); padding: 8px 18px; }

  .achievements-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; max-width: 1200px; margin: 0 auto; }
  .achievement-card { padding: 48px 40px; border: 1px solid var(--border); background: var(--surface); transition: background 0.3s; }
  .achievement-card:hover { background: var(--surface2); }
  .achievement-icon { font-size: 1.8rem; margin-bottom: 20px; display: block; }
  .achievement-title { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; margin-bottom: 12px; }
  .achievement-desc { font-size: 0.9rem; line-height: 1.65; color: rgba(240,237,230,0.5); }

  .contact { position: relative; overflow: hidden; }
  .contact-bg { position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 100%, rgba(232,197,71,0.07) 0%, transparent 70%); pointer-events: none; }
  .contact-inner { max-width: 800px; margin: 0 auto; text-align: center; position: relative; }
  .contact-title { font-family: var(--font-display); font-size: clamp(3rem, 7vw, 6rem); font-weight: 800; letter-spacing: -0.04em; line-height: 1; margin-bottom: 32px; }
  .contact-title em { color: var(--accent); font-style: normal; }
  .contact-sub { font-size: 1.05rem; line-height: 1.7; color: rgba(240,237,230,0.5); margin-bottom: 56px; }
  .contact-links { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; margin-bottom: 60px; }
  .contact-link { display: flex; align-items: center; gap: 10px; font-family: var(--font-mono); font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted); text-decoration: none; padding: 14px 22px; border: 1px solid var(--border); transition: all 0.25s; }
  .contact-link:hover { color: var(--accent); border-color: var(--accent); }

  footer { border-top: 1px solid var(--border); padding: 32px 60px; display: flex; align-items: center; justify-content: space-between; background: var(--surface); }
  footer p { font-family: var(--font-mono); font-size: 0.75rem; color: var(--muted); }
  footer span { color: var(--accent); }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeLeft { from { opacity: 0; transform: translateX(40px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  @keyframes floatOrb { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-16px); } }
  @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(1.3); } }

  .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .reveal.visible { opacity: 1; transform: translateY(0); }
  .rd1 { transition-delay: 0.1s; } .rd2 { transition-delay: 0.2s; } .rd3 { transition-delay: 0.3s; }

  @media (max-width: 960px) {
    nav { padding: 18px 24px; } .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; padding: 100px 24px 60px; }
    .hero-right { order: -1; } .photo-frame { width: 260px; height: 320px; }
    section { padding: 80px 24px; }
    .about-grid { grid-template-columns: 1fr; gap: 48px; }
    .achievements-grid { grid-template-columns: 1fr; }
    .exp-item { grid-template-columns: 1fr; gap: 20px; }
    .edu-card { flex-direction: column; gap: 24px; padding: 40px 24px; }
    footer { padding: 24px; flex-direction: column; gap: 12px; text-align: center; }
  }
`;

const iconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const skills = {
  Languages: [
    { name: "JavaScript", icon: `${iconBase}/javascript/javascript-original.svg` },
    { name: "TypeScript", icon: `${iconBase}/typescript/typescript-original.svg` },
    { name: "Python", icon: `${iconBase}/python/python-original.svg` },
    { name: "Java", icon: `${iconBase}/java/java-original.svg` },
    { name: "C/C++", icon: `${iconBase}/cplusplus/cplusplus-original.svg` },
  ],
  "Web Dev": [
    { name: "React.js", icon: `${iconBase}/react/react-original.svg` },
    { name: "Next.js", icon: `${iconBase}/nextjs/nextjs-original.svg` },
    { name: "Node.js", icon: `${iconBase}/nodejs/nodejs-original.svg` },
    { name: "Express.js", icon: `${iconBase}/express/express-original.svg` },
    { name: "Socket.io", icon: `${iconBase}/socketio/socketio-original.svg` },
    { name: "Firebase", icon: `${iconBase}/firebase/firebase-plain.svg` },
  ],
  Databases: [
    { name: "MongoDB", icon: `${iconBase}/mongodb/mongodb-original.svg` },
    { name: "MySQL", icon: `${iconBase}/mysql/mysql-original.svg` },
  ],
  Tools: [
    { name: "Git", icon: `${iconBase}/git/git-original.svg` },
    { name: "Postman", icon: `${iconBase}/postman/postman-original.svg` },
    { name: "Redux", icon: `${iconBase}/redux/redux-original.svg` },
    { name: "Vercel", icon: `${iconBase}/vercel/vercel-original.svg` },
  ],
};

const ChatMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#0f0f0f"/>
    <rect x="0" y="0" width="88" height="200" fill="#161616"/>
    <rect x="10" y="14" width="50" height="7" rx="3" fill="#2a2a2a"/>
    {[34,50,66,82,98,114].map((y,i) => (
      <g key={i}>
        <circle cx="22" cy={y+5} r="8" fill={i===0?"rgba(232,197,71,0.8)":"#252525"}/>
        <rect x="36" y={y} width={28+i*3} height="5" rx="2" fill={i===0?"#333":"#1e1e1e"}/>
        <rect x="36" y={y+8} width={20+i} height="3" rx="1" fill="#1a1a1a"/>
      </g>
    ))}
    <rect x="90" y="0" width="270" height="200" fill="#0a0a0a"/>
    <rect x="90" y="0" width="270" height="30" fill="#111"/>
    <circle cx="108" cy="15" r="8" fill="#222"/>
    <rect x="122" y="9" width="55" height="6" rx="3" fill="#2a2a2a"/>
    <rect x="122" y="17" width="38" height="4" rx="2" fill="#1a1a1a"/>
    <rect x="100" y="42" width="115" height="28" rx="8" fill="#1c1c1c"/>
    <rect x="110" y="50" width="75" height="5" rx="2" fill="#2e2e2e"/>
    <rect x="110" y="58" width="52" height="4" rx="2" fill="#252525"/>
    <rect x="195" y="80" width="130" height="28" rx="8" fill="rgba(232,197,71,0.12)"/>
    <rect x="205" y="88" width="88" height="5" rx="2" fill="rgba(232,197,71,0.45)"/>
    <rect x="205" y="96" width="60" height="4" rx="2" fill="rgba(232,197,71,0.28)"/>
    <rect x="100" y="118" width="100" height="28" rx="8" fill="#1c1c1c"/>
    <rect x="110" y="126" width="62" height="5" rx="2" fill="#2e2e2e"/>
    <rect x="110" y="134" width="44" height="4" rx="2" fill="#252525"/>
    <rect x="90" y="170" width="270" height="30" fill="#111"/>
    <rect x="98" y="178" width="210" height="14" rx="7" fill="#1c1c1c"/>
    <circle cx="344" cy="185" r="9" fill="rgba(232,197,71,0.85)"/>
    <polygon points="340,181 340,189 348,185" fill="#0a0a0a"/>
  </svg>
);

const AIMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#0a0a0a"/>
    <rect x="0" y="0" width="360" height="38" fill="#111"/>
    <circle cx="20" cy="19" r="12" fill="rgba(78,205,196,0.15)" stroke="rgba(78,205,196,0.35)" strokeWidth="1"/>
    <text x="20" y="23" textAnchor="middle" fontSize="10" fill="#4ecdc4" fontFamily="monospace" fontWeight="600">AI</text>
    <rect x="42" y="12" width="75" height="7" rx="3" fill="#1e1e1e"/>
    <rect x="42" y="21" width="48" height="5" rx="2" fill="#181818"/>
    <rect x="12" y="50" width="238" height="46" rx="10" fill="#161616" stroke="rgba(78,205,196,0.12)" strokeWidth="1"/>
    <rect x="22" y="60" width="155" height="5" rx="2" fill="#2a2a2a"/>
    <rect x="22" y="70" width="125" height="5" rx="2" fill="#222"/>
    <rect x="22" y="80" width="95" height="5" rx="2" fill="#1e1e1e"/>
    <rect x="22" y="106" width="58" height="18" rx="9" fill="rgba(78,205,196,0.1)" stroke="rgba(78,205,196,0.22)" strokeWidth="0.5"/>
    <text x="51" y="119" textAnchor="middle" fontSize="8" fill="#4ecdc4" fontFamily="monospace">DERMA AI</text>
    <rect x="140" y="134" width="208" height="30" rx="10" fill="rgba(232,197,71,0.08)" stroke="rgba(232,197,71,0.18)" strokeWidth="0.5"/>
    <rect x="152" y="143" width="135" height="5" rx="2" fill="rgba(232,197,71,0.38)"/>
    <rect x="152" y="151" width="85" height="5" rx="2" fill="rgba(232,197,71,0.22)"/>
    <rect x="0" y="172" width="360" height="28" fill="#111"/>
    <rect x="10" y="178" width="300" height="16" rx="8" fill="#1c1c1c"/>
    <circle cx="342" cy="186" r="9" fill="rgba(78,205,196,0.7)"/>
    <polygon points="338,182 338,190 346,186" fill="#0a0a0a"/>
  </svg>
);

const VideoMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#0a0a0a"/>
    <rect x="0" y="0" width="360" height="34" fill="#111"/>
    <rect x="12" y="10" width="48" height="14" rx="3" fill="rgba(232,197,71,0.85)"/>
    <rect x="68" y="12" width="150" height="10" rx="5" fill="#1e1e1e"/>
    <rect x="12" y="44" width="218" height="126" rx="6" fill="#0f0f0f" stroke="#1e1e1e" strokeWidth="1"/>
    <rect x="12" y="44" width="218" height="126" rx="6" fill="#131313"/>
    <circle cx="121" cy="107" r="22" fill="rgba(232,197,71,0.12)" stroke="rgba(232,197,71,0.35)" strokeWidth="1"/>
    <polygon points="114,97 114,117 134,107" fill="rgba(232,197,71,0.85)"/>
    <rect x="18" y="158" width="206" height="3" rx="1" fill="#2a2a2a"/>
    <rect x="18" y="158" width="88" height="3" rx="1" fill="rgba(232,197,71,0.75)"/>
    <circle cx="106" cy="159" r="5" fill="#e8c547"/>
    {[0,1,2].map(i => (
      <g key={i}>
        <rect x="242" y={44+i*44} width="106" height="38" rx="4" fill="#161616" stroke="#1e1e1e" strokeWidth="0.5"/>
        <rect x="246" y={48+i*44} width="46" height="30" rx="3" fill="#1e1e1e"/>
        <rect x="300" y={50+i*44} width="40" height="5" rx="2" fill="#2a2a2a"/>
        <rect x="300" y={58+i*44} width="28" height="4" rx="2" fill="#1e1e1e"/>
        <rect x="300" y={66+i*44} width="20" height="3" rx="1" fill="#181818"/>
      </g>
    ))}
  </svg>
);

const RentalMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#0a0a0a"/>
    <rect x="0" y="0" width="360" height="34" fill="#111"/>
    <rect x="12" y="9" width="65" height="16" rx="3" fill="rgba(232,197,71,0.82)"/>
    <rect x="195" y="11" width="48" height="12" rx="6" fill="#1e1e1e"/>
    <rect x="250" y="11" width="48" height="12" rx="6" fill="#1e1e1e"/>
    <rect x="306" y="9" width="42" height="16" rx="8" fill="rgba(232,197,71,0.15)" stroke="rgba(232,197,71,0.3)" strokeWidth="0.5"/>
    {[0,1,2].map(i => (
      <g key={i}>
        <rect x={12+i*116} y="50" width="104" height="132" rx="8" fill="#141414" stroke="#1e1e1e" strokeWidth="0.5"/>
        <rect x={20+i*116} y="58" width="88" height="54" rx="4" fill="#1c1c1c"/>
        <ellipse cx={64+i*116} cy="88" rx="28" ry="12" fill="#232323"/>
        <rect x={22+i*116} y="84" width="84" height="14" rx="2" fill="#272727"/>
        <circle cx={38+i*116} cy="107" r="7" fill="#2e2e2e" stroke="#3a3a3a" strokeWidth="1"/>
        <circle cx={38+i*116} cy="107" r="3" fill="#484848"/>
        <circle cx={90+i*116} cy="107" r="7" fill="#2e2e2e" stroke="#3a3a3a" strokeWidth="1"/>
        <circle cx={90+i*116} cy="107" r="3" fill="#484848"/>
        <rect x={20+i*116} y="124" width="58" height="5" rx="2" fill="#2a2a2a"/>
        <rect x={20+i*116} y="132" width="38" height="4" rx="2" fill="#222"/>
        <rect x={20+i*116} y="140" width="25" height="5" rx="2" fill="rgba(232,197,71,0.5)"/>
        <rect x={20+i*116} y="152" width="88" height="22" rx="4" fill={i===1?"rgba(232,197,71,0.18)":"#1c1c1c"} stroke={i===1?"rgba(232,197,71,0.4)":"#222"} strokeWidth="0.5"/>
        <text x={64+i*116} y="167" textAnchor="middle" fontSize="8" fill={i===1?"#e8c547":"#3a3a3a"} fontFamily="monospace">RENT NOW</text>
      </g>
    ))}
  </svg>
);

const DrowsyMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#060606"/>
    <rect x="100" y="18" width="160" height="166" fill="none" stroke="rgba(78,205,196,0.55)" strokeWidth="1.5" strokeDasharray="8 4"/>
    {[[100,18],[260,18],[100,184],[260,184]].map(([x,y],i) => (
      <g key={i}>
        <rect x={x+(i%2===1?-10:0)} y={y+(i>1?-3:0)} width="10" height="2.5" fill="#4ecdc4" opacity="0.9"/>
        <rect x={x+(i%2===1?-2.5:0)} y={y+(i>1?-10:0)} width="2.5" height="10" fill="#4ecdc4" opacity="0.9"/>
      </g>
    ))}
    <ellipse cx="180" cy="110" rx="72" ry="80" fill="none" stroke="#222" strokeWidth="1"/>
    <ellipse cx="148" cy="98" rx="20" ry="10" fill="none" stroke="rgba(78,205,196,0.8)" strokeWidth="1.2"/>
    <circle cx="148" cy="98" r="5" fill="rgba(78,205,196,0.25)"/>
    {[[128,98],[168,98],[148,88],[148,108],[136,92],[160,104]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2" fill="#4ecdc4" opacity="0.7"/>)}
    <ellipse cx="212" cy="98" rx="20" ry="10" fill="none" stroke="rgba(78,205,196,0.8)" strokeWidth="1.2"/>
    <circle cx="212" cy="98" r="5" fill="rgba(78,205,196,0.25)"/>
    {[[192,98],[232,98],[212,88],[212,108],[200,92],[224,104]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2" fill="#4ecdc4" opacity="0.7"/>)}
    <rect x="8" y="8" width="118" height="22" rx="4" fill="rgba(78,205,196,0.08)" stroke="rgba(78,205,196,0.28)" strokeWidth="0.5"/>
    <circle cx="20" cy="19" r="5" fill="#4ecdc4" opacity="0.8"/>
    <text x="30" y="23" fontSize="9" fill="#4ecdc4" fontFamily="monospace">ALERT: AWAKE</text>
    <rect x="234" y="8" width="118" height="22" rx="4" fill="rgba(232,197,71,0.08)" stroke="rgba(232,197,71,0.25)" strokeWidth="0.5"/>
    <text x="293" y="23" textAnchor="middle" fontSize="9" fill="#e8c547" fontFamily="monospace">EAR: 0.38</text>
  </svg>
);

const QRMockup = () => (
  <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="360" height="200" fill="#0a0a0a"/>
    <rect x="18" y="18" width="132" height="164" rx="8" fill="#141414" stroke="#1e1e1e" strokeWidth="0.5"/>
    <text x="84" y="42" textAnchor="middle" fontSize="8" fill="#555" fontFamily="monospace">SCAN TO ORDER</text>
    {Array.from({length:7}).map((_,r)=>Array.from({length:7}).map((_,c)=>{
      const corner=(r<2&&c<2)||(r<2&&c>4)||(r>4&&c<2);
      return <rect key={`${r}${c}`} x={38+c*13} y={52+r*13} width="11" height="11" rx="1" fill={corner?"rgba(232,197,71,0.85)":(r*7+c)%3===0?"#252525":"#1a1a1a"} opacity={corner?1:0.6}/>;
    }))}
    <text x="84" y="164" textAnchor="middle" fontSize="7.5" fill="#444" fontFamily="monospace">TABLE #07</text>
    <rect x="162" y="18" width="180" height="164" rx="8" fill="#141414" stroke="#1e1e1e" strokeWidth="0.5"/>
    <rect x="170" y="28" width="164" height="16" rx="3" fill="#1a1a1a"/>
    <text x="252" y="40" textAnchor="middle" fontSize="8" fill="#555" fontFamily="monospace">MENU — TABLE 7</text>
    {[0,1,2,3].map(i=>(
      <g key={i}>
        <rect x="170" y={54+i*28} width="164" height="22" rx="4" fill={i===0?"rgba(232,197,71,0.1)":"#111"} stroke={i===0?"rgba(232,197,71,0.28)":"transparent"} strokeWidth="0.5"/>
        <rect x="178" y={60+i*28} width="48" height="5" rx="2" fill={i===0?"rgba(232,197,71,0.48)":"#2a2a2a"}/>
        <rect x="178" y={68+i*28} width="32" height="3" rx="1" fill="#1e1e1e"/>
        <text x="326" y={72+i*28} textAnchor="end" fontSize="8.5" fill={i===0?"#e8c547":"#333"} fontFamily="monospace">₹{180+i*50}</text>
      </g>
    ))}
    <rect x="170" y="164" width="164" height="12" rx="6" fill="rgba(232,197,71,0.14)" stroke="rgba(232,197,71,0.28)" strokeWidth="0.5"/>
    <text x="252" y="173" textAnchor="middle" fontSize="7" fill="#e8c547" fontFamily="monospace">ADD TO ORDER</text>
  </svg>
);

const MOCKUPS = { chat: ChatMockup, ai: AIMockup, video: VideoMockup, rental: RentalMockup, drowsy: DrowsyMockup, qrmenu: QRMockup };

const projects = [
  { id:"chat",  title:"AFullStack Chat App", desc:"Real-time messaging with WebSocket bidirectional comms, JWT auth, and scalable REST APIs for chat persistence.", stack:["Node.js","Socket.io","MongoDB","JWT"] },
  { id:"ai",    title:"Derma AI", desc:"AI-powered skincare chatbot integrating OpenAI API for prompt engineering and dermatological guidance.", stack:["OpenAI API","Node.js","Express.js"] },
  { id:"video", title:"TubeClone", desc:"Full-stack YouTube replica with Cloudinary for adaptive bitrate streaming and dynamic resolution delivery.", stack:["MERN Stack","Cloudinary","JWT"] },
  { id:"rental",title:"Renify", desc:"Vehicle rental platform with booking workflows, availability tracking, and MongoDB schema for records.", stack:["React.js","Node.js","MongoDB"] },
  { id:"drowsy",title:"Drowsiness Detection", desc:"CV fatigue model analyzing eye aspect ratio using facial landmarks with real-time driver alert system.", stack:["Python","OpenCV","CV AI"] },
  { id:"qrmenu",title:"QR Menu System", desc:"QR-based restaurant ordering with backend order processing and concurrent customer request optimizations.", stack:["Node.js","MongoDB","QR APIs"] },
];

const achievements = [
  { icon:"⚡", title:"400+ LeetCode Problems", desc:"Solved 400+ DSA problems demonstrating strong algorithmic and problem-solving depth." },
  { icon:"🏆", title:"Hackathon Winner", desc:"Won college hackathon by delivering a complete full-stack solution under tight time constraints." },
  { icon:"📺", title:"YouTube Educator", desc:"Runs a YouTube channel teaching DSA and Web Development to aspiring developers." },
];

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x:-100, y:-100 });
  const [followerPos, setFollowerPos] = useState({ x:-100, y:-100 });
  const followerRef = useRef({ x:-100, y:-100 });
  const rafRef = useRef();

  useEffect(() => {
    const move = e => { setCursorPos({ x:e.clientX, y:e.clientY }); followerRef.current = { x:e.clientX, y:e.clientY }; };
    window.addEventListener("mousemove", move);
    const animate = () => {
      setFollowerPos(prev => ({ x: prev.x+(followerRef.current.x-prev.x)*0.12, y: prev.y+(followerRef.current.y-prev.y)*0.12 }));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(rafRef.current); };
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("visible"); }), { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const marqueeItems = ["Node.js","React.js","MongoDB","Express.js","Python","TypeScript","Full Stack","Backend Dev","DSA","Open to Work","Socket.io","Next.js","OpenAI API","JWT Auth"];
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <style>{style}</style>
      <div className="cursor" style={{ left:cursorPos.x-6, top:cursorPos.y-6 }} />
      <div className="cursor-follower" style={{ left:followerPos.x-20, top:followerPos.y-20 }} />

      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">AT<span>.</span></a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="mailto:arpittrivedi099@gmail.com" className="nav-cta">Hire Me</a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-grid-bg" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />

        <div className="hero-left">
          <div className="hero-tag"><span className="avail-dot"/>Available for opportunities</div>
          <h1 className="hero-name">
            Arpit
            <span className="outline">Tri<span className="aw">ve</span>di</span>
          </h1>
          <div className="hero-sub">// Backend Developer & Full Stack Engineer</div>
          <p className="hero-desc">
            Building <strong>scalable backends</strong>, real-time systems, and AI-integrated apps.
            Based in <strong>Indore, India</strong> — open to full-time roles.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary"><span>View Projects</span></a>
            <a href="#contact" className="btn-outline">Get In Touch</a>
          </div>
        </div>

        {/* HERO PHOTO */}
        <div className="hero-right">
          <div className="photo-frame">
            <img
              src={PHOTO_URL}
              alt="Arpit Trivedi — Backend Developer"
              onError={e => {
                e.target.style.display = "none";
                e.target.parentNode.style.background = "linear-gradient(135deg, #1a1a1a 0%, #111 100%)";
              }}
            />
            <div className="photo-overlay" />
            <div className="photo-badge">Backend Dev<br/>Full Stack Engineer</div>
            <div className="photo-tag">📍 Indore, India</div>
          </div>
        </div>

        {/* STATS */}
        <div className="hero-stats-row">
          {[["5+","Full Stack Projects"],["400+","LeetCode Solved"],["2","Internships"],["2025","Graduated"]].map(([num,label]) => (
            <div className="stat-item" key={label}>
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((item,i) => <div key={i} className="marquee-item"><span className="dot"/>{item}</div>)}
        </div>
      </div>

      {/* ABOUT — with tech icon pills */}
      <section id="about">
        <div className="about-grid">
          <div>
            <div className="section-header reveal">
              <div className="section-num">01 — About</div>
              <h2 className="section-title">Who I<br/>Am</h2>
            </div>
            <div className="about-text reveal rd1">
              <p>I'm <strong>Arpit Trivedi</strong>, a CSE graduate from Indore with a strong foundation in backend engineering and full-stack development.</p>
              <p>I specialize in <strong>Node.js, Express, MongoDB</strong>, and real-time systems — and I love integrating AI into products that solve real problems.</p>
              <p>Outside code: I run a <strong>YouTube channel</strong> teaching DSA & web dev, grind LeetCode, and build things that matter.</p>
            </div>
          </div>
          <div className="skills-grid reveal rd2">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group}>
                <div className="skill-group-label">{group}</div>
                <div className="skill-pills">
                  {items.map(s => (
                    <div key={s.name} className="tech-pill">
                      <img src={s.icon} alt={s.name} onError={e => e.target.style.display="none"} />
                      {s.name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience" id="experience">
        <div className="exp-container">
          <div className="section-header reveal">
            <div className="section-num">02 — Experience</div>
            <h2 className="section-title">Where I've<br/>Worked</h2>
          </div>
          <div className="exp-item reveal rd1">
            <div>
              <div className="exp-role">Backend Dev Intern</div>
              <div className="exp-company">NetDev Pvt. Ltd.</div>
              <div className="exp-period">Internship</div>
            </div>
            <div>
              <div className="exp-tech">
                {["Node.js","Express.js","MongoDB","QR APIs"].map(t=><span key={t} className="tech-tag">{t}</span>)}
              </div>
              <ul className="exp-bullets">
                <li>Developed QR-based restaurant ordering system enabling instant menu access for customers.</li>
                <li>Built backend order processing workflows, menu management modules, and API endpoints.</li>
                <li>Optimized request handling for concurrent customer ordering scenarios.</li>
              </ul>
            </div>
          </div>
          <div className="exp-item reveal rd2">
            <div>
              <div className="exp-role">Backend Developer</div>
              <div className="exp-company">Nava Juni (Startup)</div>
              <div className="exp-period">Prototype Phase</div>
            </div>
            <div>
              <div className="exp-tech">
                {["Node.js","Express.js","MongoDB","REST APIs","Admin Dashboard"].map(t=><span key={t} className="tech-tag">{t}</span>)}
              </div>
              <ul className="exp-bullets">
                <li>Developed news delivery APIs for Gujarati short-news content platform.</li>
                <li>Designed database schema for article categorization, tagging, and publishing workflows.</li>
                <li>Built admin modules for content posting, editing, and real-time news updates.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS — with SVG mockup previews */}
      <section id="projects">
        <div className="section-header reveal" style={{ maxWidth:1200, margin:"0 auto 72px" }}>
          <div className="section-num">03 — Projects</div>
          <h2 className="section-title">Things I've<br/>Built</h2>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => {
            const MockupComp = MOCKUPS[p.id];
            return (
              <div key={i} className={`project-card reveal rd${(i%3)+1}`}>
                <div className="project-mockup"><MockupComp /></div>
                <div className="project-body">
                  <div className="project-num">0{i+1}</div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-desc">{p.desc}</p>
                  <div className="project-stack">
                    {p.stack.map(s=><span key={s} className="stack-item">{s}</span>)}
                  </div>
                  <div className="project-arrow">View more →</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="education" id="education">
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div className="section-header reveal">
            <div className="section-num">04 — Education</div>
            <h2 className="section-title">Academic<br/>Background</h2>
          </div>
          <div className="edu-card reveal rd1">
            <div className="edu-year">2025</div>
            <div>
              <div className="edu-degree">B.Tech — Computer Science Engineering</div>
              <div className="edu-school">Sushila Devi Bansal Institute Of Technology · Indore, India</div>
              <div className="edu-cgpa"><span>CGPA</span><strong style={{ color:"var(--text)", fontSize:"1.1rem" }}>6.7</strong></div>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements">
        <div className="section-header reveal" style={{ maxWidth:1200, margin:"0 auto 72px" }}>
          <div className="section-num">05 — Achievements</div>
          <h2 className="section-title">What I've<br/>Earned</h2>
        </div>
        <div className="achievements-grid">
          {achievements.map((a,i) => (
            <div key={i} className={`achievement-card reveal rd${i+1}`}>
              <span className="achievement-icon">{a.icon}</span>
              <h3 className="achievement-title">{a.title}</h3>
              <p className="achievement-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="contact-bg" />
        <div className="contact-inner">
          <div className="section-num reveal" style={{ justifyContent:"center" }}>06 — Contact</div>
          <h2 className="contact-title reveal">Let's <em>Build</em><br/>Together</h2>
          <p className="contact-sub reveal rd1">Open to backend, full-stack, or internship roles. Got a project in mind? Let's talk.</p>
          <div className="contact-links reveal rd2">
            <a href="mailto:arpittrivedi099@gmail.com" className="contact-link">✉ Email</a>
            <a href="https://linkedin.com/in/arpit-trivedi-b91763218" className="contact-link" target="_blank" rel="noreferrer">in LinkedIn</a>
            <a href="tel:+918770942365" className="contact-link">📞 +91 8770942365</a>
          </div>
          <a href="mailto:arpittrivedi099@gmail.com" className="btn-primary reveal rd3"><span>Send me a message →</span></a>
        </div>
      </section>

      <footer>
        <p>© 2025 <span>Arpit Trivedi</span>. Designed & built with intent.</p>
        <p>Indore, Madhya Pradesh, India</p>
      </footer>
    </>
  );
}