import { memo, useCallback, useRef, useState } from 'react';
import { FaceCanvas, type Mood } from './face/FaceCanvas';
import { faces } from './face/content';
import { useFitHeadline, useScrollScenes, useTheme } from './hooks';
const GITHUB = 'https://github.com/EswaramoorthyS';
const EMAIL = 'smeswaramoorthy@gmail.com';
function Arrow({ diagonal = false }: {
    diagonal?: boolean;
}) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-6-6 6 6-6 6'}/></svg>;
}
const Header = memo(function Header({ dark, toggle }: {
    dark: boolean;
    toggle: () => void;
}) {
    return <header className="site-header"><a className="identity" href="#home"><span className="avatar"><img src="/faces/base.webp" alt=""/></span><span>eswar<span className="identity-dot">.</span></span></a><nav aria-label="Main navigation"><a className="nav-work" href="#work">Work <span>03</span></a><a href="#about">About</a><a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal/></a><button className="theme-toggle" type="button" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}><span className="theme-sun" aria-hidden="true">☀</span><span className="theme-moon" aria-hidden="true">☾</span><span className="theme-knob"/></button></nav></header>;
});
function MascotHero() {
    const stageRef = useRef<HTMLDivElement>(null);
    const title = useFitHeadline<HTMLHeadingElement>();
    const [mood, setMood] = useState<Mood>({ face: 'base', patience: 100, pulls: 0 });
    const onMood = useCallback((value: Mood) => setMood(value), []);
    return <section className="hero" id="home" aria-labelledby="hero-heading">
    <div className="hero-meta"><span>Frontend & mobile developer</span><span><i className="location-dot"/> Based in India. Building everywhere.</span></div>
    <div className="headline-wrap"><h1 ref={title} id="hero-heading" className="headline"><span>Hey, I’m </span><span className="marker">Eswar</span><span className="headline-stop">.</span></h1></div>
    <div className="hero-grid">
      <div className="hero-bio"><span className="handwritten">A little personality. A lot of pixels.</span><h2>I build things<br /> you’ll love to use.</h2><p>Thoughtful websites. Apps that feel at home in your hand. I’m Eswaramoorthy, a frontend & mobile developer who cares how it all comes together.</p><a className="round-link" href="#work"><span className="round-link-icon">↓</span> Take a look around</a></div>
      <div ref={stageRef} className="stage"><div className={`face-hint ${mood.pulls ? 'hint-dismissed' : ''}`} aria-hidden="true">go on, pull a face.<svg viewBox="0 0 70 60" fill="none"><path d="M60 4C29 0 12 18 17 47m-9-9 9 10 8-13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></div></div>
      <div className="hero-aside"><div className="mood-readout"><span className="mood-caption">A very interactive introduction</span><div className="mood-line"><span>Current mood</span><span className="current-mood" aria-live="polite">{faces[mood.face].mood}</span></div><div className="patience-line"><span>Patience</span><span>{mood.patience}%</span></div><div className="patience-track" role="meter" aria-label="Mascot patience" aria-valuemin={0} aria-valuemax={100} aria-valuenow={mood.patience}><span style={{ width: `${mood.patience}%`, background: `color-mix(in oklab, #2f4bf0 ${mood.patience}%, #e8412c)` }}/></div><p>Drag to stretch. Let go to surprise.<br />A small experiment in making the web feel alive.</p></div><a className="hero-contact" href={`mailto:${EMAIL}`}>Have a good idea? <Arrow diagonal/><span>Let’s make it real.</span></a></div>
    </div>
    <FaceCanvas stageRef={stageRef} discColor="#2f4bf0" onMood={onMood}/>
    <div className="hero-bottom"><span>Serious about interfaces. Not so serious about everything else.</span><a href="#work">Keep scrolling <span>↓</span></a></div>
  </section>;
}
const Toolkit = memo(function Toolkit() {
    return <div className="toolkit" aria-label="Development toolkit"><span className="toolkit-title">The usual suspects</span><div><span className="tool-react">⚛ <b>React</b></span><span>⚛ <b>React Native</b></span><span className="tool-flutter">◈ <b>Flutter</b></span><span><i className="js-icon">JS</i> <b>JavaScript</b></span><span className="tool-node">⬡ <b>Node.js</b></span></div><span className="toolkit-end" aria-hidden="true">✳</span></div>;
});
function IcubePreview() {
    return <div className="icube-browser device-shell" aria-hidden="true"><div className="browser-chrome"><span>● ● ●</span><span>icube · web experience</span><span>+</span></div><div className="icube-site"><div className="icube-nav"><span>i<b>cube</b><sup>®</sup></span><small>A fresh perspective.</small><small>Menu ☰</small></div><div className="icube-main"><p>Ideas take shape here.</p><h4>A better<br />way forward.</h4><span className="icube-cta">Discover iCube <Arrow diagonal/></span><div className="cube-composition"><div className="solid-cube"><i /><b /><span /></div><div className="solid-cube cube-small"><i /><b /><span /></div><div className="solid-cube cube-low"><i /><b /><span /></div></div></div><div className="icube-footer"><span>Made to connect.</span><span>Scroll to explore ↓</span></div></div></div>;
}
function AuthPhone({ otp = false }: {
    otp?: boolean;
}) {
    return <div className={`auth-phone ${otp ? 'otp-phone' : ''}`} aria-hidden="true"><div className="phone-island"/><div className="phone-status"><span>9:41</span><span>▮▮▮ ▰</span></div><div className="auth-screen"><span className="auth-brand">a✳</span><span className="auth-greeting">{otp ? 'You’re one' : 'Good to'}<br />{otp ? 'step away.' : 'see you.'}</span><p>{otp ? 'A little code. A fresh start.' : 'Your next chapter starts here.'}</p>{otp ? <div className="otp-fields"><span>2</span><span>4</span><span>8</span><span>6</span></div> : <><small>Email address</small><div className="auth-field">you@example.com</div><small>Password</small><div className="auth-field">•••••••• <span>◉</span></div></>}<div className="auth-cta">{otp ? 'Verify & continue' : 'Let’s get you in'} <span>↗</span></div><p className="auth-small">{otp ? 'Didn’t get the code? Resend' : 'New here? Make yourself at home'}</p>{otp ? <span className="auth-flower">✳</span> : <span className="auth-endnote">A little more you.</span>}</div><span className="phone-home"/></div>;
}
function CameraPreview() {
    return <div className="camera-window device-shell" aria-hidden="true"><div className="camera-toolbar"><span>◉ viewfinder</span><small>A different point of view.</small><span>↗</span></div><div className="camera-landscape"><div className="landscape-sun"/><div className="landscape-hill hill-one"/><div className="landscape-hill hill-two"/><div className="landscape-hill hill-three"/><div className="camera-frame"><span className="live-label">● In the moment</span><span className="crosshair">+</span><span className="frame-caption">Find something worth a closer look.</span></div></div><div className="camera-controls"><small>Made with React</small><span className="camera-shutter"/><span>↻</span></div></div>;
}
const projects = [
    { id: 'icube', name: 'iCube', category: 'A fresh perspective for the web.', description: 'A component-based React website, built with Material UI. A place to bring layout, interaction, and the details in between together.', tags: ['React', 'Material UI', 'JavaScript'], repo: 'icube', type: 'web', preview: IcubePreview },
    { id: 'native', name: 'A native first impression.', category: 'Small screen. Thoughtful details.', description: 'An exploration of the first few moments in an app. Login, OTP verification, and list screens, built with React Native.', tags: ['React Native', 'Mobile UI', 'JavaScript'], repo: 'reactNative_sample', type: 'mobile', preview: null },
    { id: 'camera', name: 'Through a different lens.', category: 'A little browser curiosity.', description: 'A camera experiment using React and react-webcam. Exploring the space between a browser API and something you can actually use.', tags: ['React', 'react-webcam', 'Browser APIs'], repo: 'videoCameraReact', type: 'web', preview: CameraPreview },
] as const;
const Work = memo(function Work() {
    const [filter, setFilter] = useState('all');
    const listRef = useRef<HTMLDivElement>(null);
    const selectFilter = (next: string) => {
        setFilter(next);
        if (listRef.current && listRef.current.getBoundingClientRect().top < 0)
            listRef.current.scrollIntoView({ behavior: 'instant', block: 'start' });
    };
    return <section id="work" className="work-section" aria-labelledby="work-heading"><div className="section-heading"><div><p className="section-note">Some things I’ve put into the world</p><h2 id="work-heading">Less talk.<br />More <span className="serif-word">making.</span></h2></div><div className="work-intro"><p>From the browser to the palm of your hand.<br />A few projects, and the thinking behind them.</p><div className="project-filters" role="group" aria-label="Filter projects">{[['all', 'All work'], ['web', 'Web'], ['mobile', 'Mobile']].map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => selectFilter(value)}>{label}{value === 'all' ? <span>03</span> : null}</button>)}</div></div></div><div ref={listRef} className="project-list"><p className="sr-only" role="status">Showing {filter === 'all' ? 'all 3 projects' : filter === 'web' ? '2 web projects' : '1 mobile project'}.</p>{projects.filter(project => filter === 'all' || project.type === filter).map(project => <article key={project.id} id={`project-${project.id}`} className={`project project-${project.id}`} data-scroll-scene><div className="project-copy"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="project-repo" href={`${GITHUB}/${project.repo}`} target="_blank" rel="noopener noreferrer">Explore the code <Arrow diagonal/></a></div><a className={`project-art art-${project.id}`} href={`${GITHUB}/${project.repo}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub`}><span className="art-label">{project.type === 'mobile' ? 'Built for the smaller screen' : 'Made for the browser'}</span><span className="art-open"><Arrow diagonal/></span>{project.preview ? <project.preview /> : <><span className="native-art-word" aria-hidden="true">hello,<br />again.</span><div className="phone-pair"><AuthPhone /><AuthPhone otp/></div></>}<span className="art-disclosure">Interface illustration, not a product screenshot</span></a></article>)}</div><a className="more-work" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noopener noreferrer">There’s more in the making.<span>Find it on GitHub <Arrow diagonal/></span></a></section>;
});
const About = memo(function About() {
    return <section id="about" className="about-section" aria-labelledby="about-heading" data-scroll-scene><div className="about-topline"><span>A little more human</span><span>Behind the screens</span></div><div className="about-layout"><div className="about-title"><h2 id="about-heading">Good code.<br />Better <span className="serif-word">feeling.</span></h2><div className="about-sticker" aria-hidden="true"><span>Made with<br />a little care.</span>✳</div></div><div className="about-details"><p className="about-lead">I like the part where an interface stops feeling like an interface.</p><p>I’m Eswaramoorthy, a frontend and mobile developer based in India. I work with React, React Native, and Flutter to turn ideas into things that feel clear, considered, and natural to use.</p><p>That might mean getting a layout just right, connecting an app to its backend, or spending a little too long on how a button feels. The small things are the thing.</p><div className="capability-row"><span>In the browser</span><p>React, JavaScript, HTML & CSS</p></div><div className="capability-row"><span>On your phone</span><p>React Native, Flutter, Dart</p></div><div className="capability-row"><span>Behind it all</span><p>Node.js, MySQL, Git</p></div><div className="learning-note"><span>↳</span> Still curious. Currently exploring cloud deployment & WebAssembly.</div></div></div></section>;
});
function Contact() {
    const [status, setStatus] = useState('Copy email');
    const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const copy = async () => {
        clearTimeout(timeout.current);
        try {
            await navigator.clipboard.writeText(EMAIL);
            setStatus('Copied!');
        }
        catch {
            setStatus('Use the email link');
        }
        timeout.current = setTimeout(() => setStatus('Copy email'), 3500);
    };
    return <section id="contact" className="contact-section" aria-labelledby="contact-heading" data-scroll-scene><div className="contact-topline"><span>Good things start with a conversation.</span><span aria-hidden="true">✳</span></div><a className="contact-headline" href={`mailto:${EMAIL}`}><h2 id="contact-heading">Have a good<br /><span className="serif-word">feeling?</span></h2><span className="contact-arrow"><Arrow diagonal/></span></a><div className="contact-baseline"><div><p>Let’s make something worth using.</p><a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></div><button className="copy-email" type="button" onClick={copy} aria-live="polite">{status}<span aria-hidden="true">⧉</span></button></div></section>;
}
export default function App() {
    const [dark, toggle] = useTheme();
    useScrollScenes();
    return <><a className="skip-link" href="#main">Skip to content</a><div className="scroll-progress" aria-hidden="true"/><Header dark={dark} toggle={toggle}/><main id="main"><MascotHero /><Toolkit /><Work /><About /><Contact /></main><footer className="site-footer"><a className="footer-brand" href="#home">eswar<span>.</span><small>Thoughtful interfaces.<br />A little room to play.</small></a><div className="footer-links"><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal/></a><a href="https://www.linkedin.com/in/eswaramoorthy-s-538944146/" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal/></a><a href="https://medium.com/@Eswar" target="_blank" rel="noopener noreferrer">Medium <Arrow diagonal/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Eswaramoorthy</span><span>Built with care. And a sense of humour.</span><a href="#home">Back to the face ↑</a></div></footer></>;
}
