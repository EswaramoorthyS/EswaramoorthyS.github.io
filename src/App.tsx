import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FaceCanvas, type Mood } from './face/FaceCanvas';
import { faces } from './face/content';
import { useFitHeadline, useScrollScenes, useTheme } from './hooks';
import { Professional } from './components/Professional';
import { Career } from './components/Career';
import { About, Background } from './components/Background';
import { profile, socialLinks } from './data/portfolio';
const GITHUB = profile.github;
const EMAIL = profile.email;
function Arrow({ diagonal = false }: {
    diagonal?: boolean;
}) {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-6-6 6 6-6 6'}/></svg>;
}
const Header = memo(function Header({ dark, toggle }: {
    dark: boolean;
    toggle: () => void;
}) {
    return <header className="site-header"><a className="identity" href="#home"><span className="avatar"><img src={faces.base.src} alt=""/></span><span>Eswar<span className="identity-dot">.</span></span></a><nav aria-label="Main navigation"><a className="nav-work" href="#work">Work</a><a href="#experience">Experience</a><a className="nav-about" href="#about">About</a><a className="nav-contact" href="#contact">Let’s talk <Arrow diagonal/></a><button className="theme-toggle" type="button" onClick={toggle} aria-label="Dark mode" aria-pressed={dark}><span className="theme-sun" aria-hidden="true">☀</span><span className="theme-moon" aria-hidden="true">☾</span><span className="theme-knob"/></button></nav></header>;
});
function MascotHero() {
    const stageRef = useRef<HTMLDivElement>(null);
    const title = useFitHeadline<HTMLHeadingElement>();
    const [mood, setMood] = useState<Mood>({ face: 'base', patience: 100, pulls: 0 });
    const onMood = useCallback((value: Mood) => setMood(value), []);
    return <section className="hero" id="home" aria-labelledby="hero-heading">
    <div className="hero-meta"><span>{profile.role} · {profile.company}</span><span><i className="location-dot"/> {profile.location}</span></div>
    <div className="headline-wrap" data-scroll-scene="exit"><h1 ref={title} id="hero-heading" className="headline"><span>Hey, I’m </span><span className="marker">Eswar</span><span className="headline-stop">.</span></h1></div>
    <div className="hero-grid">
      <div className="hero-bio"><span className="handwritten">A little personality. A lot of pixels.</span><h2>I build things<br /> you’ll love to use.</h2><p>{profile.experience} building mobile and web experiences across healthcare, payments, and financial services. Currently a {profile.role} at {profile.company}.</p><a className="round-link" href="#work"><span className="round-link-icon">↓</span> Take a look around</a></div>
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
const projectFilters = [['all', 'All work'], ['web', 'Web'], ['mobile', 'Mobile']] as const;
type ProjectFilter = typeof projectFilters[number][0];

const Work = memo(function Work() {
    const [filter, setFilter] = useState<ProjectFilter>('all');
    const listRef = useRef<HTMLDivElement>(null);
    const previousPositions = useRef<Map<string, number> | null>(null);

    useLayoutEffect(() => {
        const before = previousPositions.current;
        previousPositions.current = null;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (!before || !listRef.current || reducedMotion.matches) return;

        const cards = Array.from(listRef.current.querySelectorAll<HTMLElement>('.project'));
        const positions = cards.map(card => card.getBoundingClientRect());
        const animations: Animation[] = [];
        cards.forEach((card, index) => {
            const { top, bottom } = positions[index];
            if (top >= innerHeight || bottom <= 0) return;
            const oldTop = before.get(card.id);
            const offset = oldTop === undefined ? 12 : Math.max(-32, Math.min(32, oldTop - top));
            if (!offset) return;
            // Keep the measured scroll-scene bounds steady while its contents settle.
            for (const layer of card.children) {
                animations.push(layer.animate([
                    { translate: `0 ${offset}px`, opacity: oldTop === undefined ? .75 : 1 },
                    { translate: '0 0', opacity: 1 },
                ], { duration: 210, easing: 'cubic-bezier(.2,.75,.25,1)' }));
            }
        });
        const cancel = () => animations.forEach(animation => animation.cancel());
        reducedMotion.addEventListener('change', cancel);
        return () => {
            cancel();
            reducedMotion.removeEventListener('change', cancel);
        };
    }, [filter]);

    const selectFilter = (next: ProjectFilter) => {
        if (next === filter) return;
        const list = listRef.current;
        const cards = Array.from(list?.querySelectorAll<HTMLElement>('.project') ?? []);
        previousPositions.current = new Map(cards.map(card => [card.id, card.getBoundingClientRect().top]));
        setFilter(next);
        if (list && list.getBoundingClientRect().top < 0) {
            list.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
    };
    return <section id="independent" className="work-section independent-section" aria-labelledby="independent-heading">
      <div className="section-heading">
        <div><p className="section-note">Independent work & experiments</p><h2 id="independent-heading">Room to<br /><span className="serif-word">explore.</span></h2></div>
        <div className="work-intro">
          <p>Personal projects, small experiments,<br />and a little curiosity outside the day job.</p>
          <div className="project-filters" role="group" aria-label="Filter projects" data-filter={filter}>
            {projectFilters.map(([value, label]) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => selectFilter(value)}>{label}{value === 'all' ? <span>03</span> : null}</button>)}
          </div>
        </div>
      </div>
      <div ref={listRef} className="project-list">
        <p className="sr-only" role="status">Showing {filter === 'all' ? 'all 3 projects' : filter === 'web' ? '2 web projects' : '1 mobile project'}.</p>
        {projects.filter(project => filter === 'all' || project.type === filter).map(project => (
          <article key={project.id} id={`project-${project.id}`} className={`project project-${project.id}`} data-scroll-scene>
            <div className="project-copy">
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a className="project-repo" href={`${GITHUB}/${project.repo}`} target="_blank" rel="noopener noreferrer">Explore the code <Arrow diagonal/></a>
              {project.id === 'camera' ? <a className="demo-link" href="https://camapp-91ca0.web.app/" target="_blank" rel="noopener noreferrer">Related web-app demo <Arrow diagonal /></a> : null}
            </div>
            <a className={`project-art art-${project.id}`} href={`${GITHUB}/${project.repo}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.name} source code on GitHub`}>
              <span className="art-label">{project.type === 'mobile' ? 'Built for the smaller screen' : 'Made for the browser'}</span>
              <span className="art-open"><Arrow diagonal/></span>
              {project.preview ? <project.preview /> : <><span className="native-art-word" aria-hidden="true">hello,<br />again.</span><div className="phone-pair"><AuthPhone /><AuthPhone otp/></div></>}
              <span className="art-disclosure">Interface illustration, not a product screenshot</span>
            </a>
          </article>
        ))}
      </div>
      <a className="more-work" href={`${GITHUB}?tab=repositories`} target="_blank" rel="noopener noreferrer">There’s more in the making.<span>Find it on GitHub <Arrow diagonal/></span></a>
    </section>;
});
function Contact() {
    const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
    const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const request = useRef(0);
    useEffect(() => () => {
        request.current += 1;
        clearTimeout(timeout.current);
    }, []);
    const copy = async () => {
        const current = ++request.current;
        clearTimeout(timeout.current);
        let result: 'copied' | 'error';
        try {
            await navigator.clipboard.writeText(EMAIL);
            result = 'copied';
        }
        catch {
            result = 'error';
        }
        if (current !== request.current) return;
        setStatus(result);
        timeout.current = setTimeout(() => setStatus('idle'), 3500);
    };
    const feedback = status === 'copied' ? 'Copied!' : status === 'error' ? 'Use the email link' : '';
    return <section id="contact" className="contact-section" aria-labelledby="contact-heading" data-scroll-scene>
      <div className="contact-topline"><span>Good things start with a conversation.</span><span aria-hidden="true">✳</span></div>
      <a className="contact-headline" href={`mailto:${EMAIL}`} data-scroll-reveal>
        <h2 id="contact-heading">Have a good<br /><span className="serif-word">feeling?</span></h2><span className="contact-arrow"><Arrow diagonal/></span>
      </a>
      <div className="contact-baseline">
        <div><p>Let’s make something worth using.</p><a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
        <button className="copy-email" type="button" onClick={copy} aria-label="Copy email">
          <span className="copy-email-label" aria-hidden="true">{feedback || 'Copy email'}</span>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            {status === 'copied' ? <path className="copy-check" pathLength="1" d="m4 10 4 4 8-8"/> : <path d="M7 7h9v9H7zM4 12V4h8"/>}
          </svg>
        </button>
        <span className="sr-only" role="status">{feedback}</span>
      </div>
    </section>;
}
export default function App() {
    const [dark, toggle] = useTheme();
    useScrollScenes();
    return <><a className="skip-link" href="#main">Skip to content</a><div className="scroll-progress" aria-hidden="true"/><Header dark={dark} toggle={toggle}/><main id="main"><MascotHero /><Toolkit /><Professional /><Career /><About /><Work /><Background /><Contact /></main><footer className="site-footer"><a className="footer-brand" href="#home">eswar<span>.</span><small>Thoughtful interfaces.<br />A little room to play.</small></a><div className="footer-links">{socialLinks.map(link => <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer">{link.name} <Arrow diagonal /></a>)}</div><div className="footer-bottom"><span>© {new Date().getFullYear()} Eswaramoorthy</span><span>Built with care. And a sense of humour.</span><a href="#home">Back to the face ↑</a></div></footer></>;
}
