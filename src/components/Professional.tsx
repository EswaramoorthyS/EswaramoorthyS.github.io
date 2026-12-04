import { memo, useEffect, useState } from 'react';
import { additionalContributions, professionalProjects, type ProfessionalProject } from '../data/portfolio';
import './professional.css';
function ExternalArrow() {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>;
}
const orderSteps = ['Order received', 'In progress', 'On its way'];
const lastOrderStep = orderSteps.length - 1;

/** Conceptual compositions show the domain, never a recreation of a client's UI. */
function ContributionIllustration({ project, orderStep }: {
    project: ProfessionalProject;
    orderStep?: number;
}) {
    const flow = project.visual === 'pharmacy' ? orderSteps : project.visual === 'healthcare'
        ? ['Find support', 'Plan a visit', 'Stay connected'] : ['Your account', 'Review your bill', 'Make a payment'];
    const description = `${project.name}: conceptual ${project.visual} workflow illustration, not a product screenshot`;
    return <div className={`contribution-visual visual-${project.visual}`} data-scroll-scene data-scroll-reveal role="img" aria-label={project.visual === 'pharmacy' ? `${description}. Steps: ${orderSteps.join(', ')}.` : description}>
    <span className="contribution-visual-label">{project.sector}</span>
    <div className="contribution-device-stage" aria-hidden="true">
      <div className="contribution-device">
        <div className="contribution-device-top"><span>9:41</span><i /><span>▮▮ ▰</span></div>
        <div className="contribution-screen">
          <span className="concept-brand">{project.visual === 'pharmacy' ? 'a little peace of mind.' : project.visual === 'healthcare' ? 'care, connected.' : 'everyday energy.'}</span>
          <div className="concept-intro">{project.visual === 'pharmacy' ? <>Your next step.<br />A little clearer.</> : project.visual === 'healthcare' ? <>The right care.<br />Within reach.</> : <>Less to worry.<br />More to life.</>}</div>
          <div className="concept-art">{project.visual === 'pharmacy' ? <><span className="concept-pill pill-a"/><span className="concept-pill pill-b"/><span className="concept-pill pill-c"/></> : project.visual === 'healthcare' ? <span className="concept-health-cross">+</span> : <span className="concept-bolt">ϟ</span>}</div>
          <div className="concept-flow">{flow.map((label, index) => (
            <span key={label} data-step={orderStep === index ? 'current' : orderStep !== undefined && index < orderStep ? 'complete' : undefined}>{label}</span>
          ))}</div>
          <div className="concept-bottom">{project.visual === 'pharmacy' ? 'More clarity. Every step.' : project.visual === 'healthcare' ? 'A little help goes a long way.' : 'One less thing on your list.'}</div>
        </div>
        <span className="contribution-home"/>
      </div>
    </div>
    <div className="contribution-callout callout-first" aria-hidden="true"><span className="callout-symbol">{project.visual === 'pharmacy' ? '◌' : project.visual === 'healthcare' ? '✳' : '↗'}</span><span>{project.visual === 'pharmacy' ? <>Designed for<br />everyday access.</> : project.visual === 'healthcare' ? <>Help, where<br />it’s needed.</> : <>From everyday bills<br />to better journeys.</>}</span></div>
    <div className="contribution-callout callout-second" aria-hidden="true"><span>{project.visual === 'pharmacy' ? 'iOS & Android' : project.visual === 'healthcare' ? 'Mobile & web' : 'Payments & delivery'}</span><span>✓</span></div>
    <span className="contribution-disclosure">Concept illustration · not a product screenshot</span>
  </div>;
}

function PharmacyWorkflow({ project }: { project: ProfessionalProject }) {
    const [step, setStep] = useState(-1);
    const playing = step >= 0 && step < lastOrderStep;

    useEffect(() => {
        if (!playing) return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const finish = () => { if (reducedMotion.matches) setStep(lastOrderStep); };
        reducedMotion.addEventListener('change', finish);
        const timer = setTimeout(() => setStep(step + 1), 1050);
        finish();
        return () => {
            clearTimeout(timer);
            reducedMotion.removeEventListener('change', finish);
        };
    }, [playing, step]);

    function play() {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        setStep(playing || reducedMotion ? lastOrderStep : 0);
    }

    return <div className="contribution-demo">
      <ContributionIllustration project={project} orderStep={step}/>
      <div className="workflow-controls">
        <div className="workflow-caption">
          <span>Order tracking preview</span>
          <p role="status" aria-label="Workflow progress">{step < 0 ? 'Three steps, from order to delivery.' : `${step + 1} / ${orderSteps.length} · ${orderSteps[step]}`}</p>
        </div>
        <button className="workflow-play" type="button" onClick={play}>
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d={playing ? 'M3 4l5 4-5 4V4Zm6 0 5 4-5 4V4Z' : 'M5 3.5 12 8l-7 4.5v-9Z'}/></svg>
          <span>{playing ? 'Skip to result' : step === lastOrderStep ? 'Replay workflow' : 'Play workflow'}</span>
        </button>
      </div>
    </div>;
}

export const Professional = memo(function Professional() {
    return <section id="work" className="professional-section" aria-labelledby="professional-heading">
    <div className="professional-heading"><div><p className="section-note">Professional contributions</p><h2 id="professional-heading">Real needs.<br />Thoughtful delivery.</h2></div><p>Healthcare, payments, and the moments in between.<br /> Selected contributions through the teams I’ve worked with.</p></div>
    <div className="contribution-list">{professionalProjects.map(project => <article className={`contribution contribution-${project.visual}`} key={project.id} id={`contribution-${project.id}`}>
      <div className="contribution-copy"><div className="contribution-meta"><span>{project.sector}</span><span>{project.period}</span></div><h3>{project.name}</h3><p className="contribution-headline">{project.headline}</p><p className="contribution-context">{project.context}</p><p>{project.contribution}</p><ul>{project.highlights.map(point => <li key={point}>{point}</li>)}</ul><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.website ? <a className="contribution-link" href={project.website} target="_blank" rel="noopener noreferrer">Organisation website <ExternalArrow /></a> : <span className="contribution-private">Professional contribution · source code is not public</span>}</div>
       {project.visual === 'pharmacy' ? <PharmacyWorkflow project={project}/> : <ContributionIllustration project={project}/>}
    </article>)}</div>
    <div className="additional-work">
      <div><h3>More along the way.</h3><p>Other products and experiences I’ve contributed to.</p></div>
      <div className="contribution-accordions">{additionalContributions.map(project => (
        <details key={project.name}>
          <summary><span>{project.name}<small>{project.focus}</small></span><span className="detail-toggle" aria-hidden="true"/></summary>
          <div className="additional-work-body">
            <p>{project.description}</p>
            <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
        </details>
      ))}</div>
    </div>
  </section>;
});
