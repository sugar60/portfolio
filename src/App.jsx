import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Menu, X } from 'lucide-react';
import { portfolioData } from './data/portfolioData';

const projects = [
  { name: 'QuantiFyd Placement Portal', description: 'A portal for managing student placement activities.', repo: 'QuantiFyd-Placement-Portal-', live: 'https://quantifyd-placement.vercel.app/', art: 'placement' },
  { name: 'Redux Todo App', description: 'A task manager using Redux for state management.', repo: 'redux-todo-app', live: 'https://redux-todo-app-two-chi.vercel.app', art: 'tasks' },
  { name: 'Login Screen', description: 'A responsive login interface.', repo: 'loginscreen', live: 'https://loginscreen-alpha.vercel.app', art: 'login' },
  { name: 'Portfolio', description: 'A personal developer portfolio website.', repo: 'portfolio', live: 'https://portfolio-for-myself1.vercel.app', art: 'portfolio' },
  { name: 'Learning', description: 'A collection of HTML learning exercises and practice work.', repo: 'learning', live: 'https://learning-smoky-sigma.vercel.app/', art: 'learning' },
];
const links = [['Home', 'home'], ['About', 'about'], ['Work', 'work'], ['Contact', 'contact']];

function Illustration() {
  return <div className="portrait" aria-label="Illustrated developer monogram" role="img">
    <span className="spark">✦</span>
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#555119" opacity=".25" /></pattern></defs>
      <circle cx="150" cy="150" r="145" fill="#e8d98e" />
      <circle cx="150" cy="150" r="145" fill="url(#dots)" />
      <path d="M42 240 Q150 165 258 240 L260 300 H40Z" fill="#454614" />
      <rect x="72" y="70" width="156" height="125" rx="14" fill="#f8f2c8" stroke="#14164d" strokeWidth="4" transform="rotate(-7 150 132)" />
      <path d="M103 112 L86 130 103 148 M195 112 L212 130 195 148 M162 105 L140 156" stroke="#14164d" strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M105 183 L191 173" stroke="#77702d" strokeWidth="3" strokeLinecap="round" />
    </svg>
    <span className="hatch">////</span>
  </div>;
}

function ProjectArt({ type }) {
  return <div className={'project-art ' + type} aria-hidden="true">
    <div className="art-window"><div className="art-bar"><i/><i/><i/></div>
      <div className="art-body"><div className="art-side"/><div className="art-main"><b/><span/><span/><div className="art-boxes"><i/><i/><i/></div></div></div>
    </div>
  </div>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = event => { if (event.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menu]);
  const [opening, setOpening] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const timer = window.setTimeout(() => setOpening(false), 1900);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div className={opening ? 'site opening-active' : 'site'} id="home">
    {opening && <div className="opening" aria-hidden="true">
      <div className="opening-fill" />
      <img className="opening-mark" src="/opening-logo.svg" alt="" />
    </div>}
    <header className="header wrap">
      <a className="brand" href="#home">Sayma<span>.</span></a>
      <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      <button className={menu ? 'menu-backdrop active' : 'menu-backdrop'} aria-label="Close navigation" tabIndex={-1} onClick={() => setMenu(false)} />
      <nav className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{label}</a>)}<a href={portfolioData.personal.resumeUrl} target="_blank" rel="noreferrer" onClick={() => setMenu(false)}>Resume</a></nav>
      <a className="social" href={portfolioData.personal.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={21}/></a>
    </header>
    <main>
      <section className="hero wrap">
        <div className="hero-copy"><p className="eyebrow">Hello, I’m Sayma,</p>
          <h1>Full Stack<br/>Developer<span>.</span></h1>
          <p className="intro">Building thoughtful web experiences, from interface to backend.</p>
          <div className="actions"><a className="button" href="#work">View work <ArrowDown size={16}/></a><a className="text-link" href={portfolioData.personal.resumeUrl} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={16}/></a><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={16}/></a></div>
        </div><Illustration/>
      </section>
      <section className="about wrap section reveal" id="about">
        <p className="index">01 / Introduction</p><h2>about.</h2>
        <div className="about-content"><p>I’m a full stack developer who enjoys building responsive applications with React, JavaScript, Node.js and MongoDB. I care about clean interfaces and practical, maintainable code.</p>
          <div className="skills"><h3>My toolkit</h3><div className="chips">{['React','JavaScript','HTML','CSS','Node.js','Express','MongoDB','Redux','Git','Vite'].map(s => <span key={s}>{s}</span>)}</div></div>
        </div>
      </section>
      <section className="section wrap reveal" id="work">
        <p className="index">02 / Selected projects</p><h2>work.</h2>
        <div className="project-grid">{projects.map((p, i) => <article className="project" key={p.repo}>
          <ProjectArt type={p.art}/><div className="project-info"><span className="project-number">0{i + 1}</span><h3>{p.name}</h3><p>{p.description}</p>
          <div className="project-links">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={15}/></a>}<a href={'https://github.com/sugar60/' + p.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a></div></div>
        </article>)}</div>
      </section>
      <section className="section wrap contact reveal" id="contact">
        <p className="index">03 / Contact</p><h2>contact.</h2>
        <dl className="contact-details">
          <div><dt>Email</dt><dd>{portfolioData.personal.email}</dd></div>
          <div><dt>GitHub</dt><dd><a href={portfolioData.personal.github} target="_blank" rel="noreferrer">github.com/sugar60</a></dd></div>
        </dl>
      </section>
    </main>
    <footer className="wrap footer"><span>© {new Date().getFullYear()} Sayma</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}
