import { memo } from 'react';
import { additionalContributions, professionalProjects, type ProfessionalProject } from '../data/portfolio';
import './professional.css';
function ExternalArrow() {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>;
}
/** Conceptual compositions show the domain, never a recreation of a client's UI. */
function ContributionIllustration({ project }: {
    project: ProfessionalProject;
}) {
    return <div className={`contribution-visual visual-${project.visual}`} data-scroll-scene data-scroll-reveal role="img" aria-label={`${project.name}: conceptual ${project.visual} workflow illustration, not a product screenshot`}>
    <span className="contribution-visual-label">{project.sector}</span>
    <div className="contribution-device-stage" aria-hidden="true">
      <div className="contribution-device">
        <div className="contribution-device-top"><span>9:41</span><i /><span>▮▮ ▰</span></div>
        <div className="contribution-screen">
          <span className="concept-brand">{project.visual === 'pharmacy' ? 'a little peace of mind.' : project.visual === 'healthcare' ? 'care, connected.' : 'everyday energy.'}</span>
          <div className="concept-intro">{project.visual === 'pharmacy' ? <>Your next step.<br />A little clearer.</> : project.visual === 'healthcare' ? <>The right care.<br />Within reach.</> : <>Less to worry.<br />More to life.</>}</div>
          <div className="concept-art">{project.visual === 'pharmacy' ? <><span className="concept-pill pill-a"/><span className="concept-pill pill-b"/><span className="concept-pill pill-c"/></> : project.visual === 'healthcare' ? <span className="concept-health-cross">+</span> : <span className="concept-bolt">ϟ</span>}</div>
          <div className="concept-flow"><span>{project.visual === 'pharmacy' ? 'Order received' : project.visual === 'healthcare' ? 'Find support' : 'Your account'}</span><span>{project.visual === 'pharmacy' ? 'In progress' : project.visual === 'healthcare' ? 'Plan a visit' : 'Review your bill'}</span><span>{project.visual === 'pharmacy' ? 'On its way' : project.visual === 'healthcare' ? 'Stay connected' : 'Make a payment'}</span></div>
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
export const Professional = memo(function Professional() {
    return <section id="work" className="professional-section" aria-labelledby="professional-heading">
    <div className="professional-heading"><div><p className="section-note">Professional contributions</p><h2 id="professional-heading">Real needs.<br />Thoughtful delivery.</h2></div><p>Healthcare, payments, and the moments in between.<br /> Selected contributions through the teams I’ve worked with.</p></div>
    <div className="contribution-list">{professionalProjects.map(project => <article className={`contribution contribution-${project.visual}`} key={project.id} id={`contribution-${project.id}`}>
      <div className="contribution-copy"><div className="contribution-meta"><span>{project.sector}</span><span>{project.period}</span></div><h3>{project.name}</h3><p className="contribution-headline">{project.headline}</p><p className="contribution-context">{project.context}</p><p>{project.contribution}</p><ul>{project.highlights.map(point => <li key={point}>{point}</li>)}</ul><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.website ? <a className="contribution-link" href={project.website} target="_blank" rel="noopener noreferrer">Organisation website <ExternalArrow /></a> : <span className="contribution-private">Professional contribution · source code is not public</span>}</div>
      <ContributionIllustration project={project}/>
    </article>)}</div>
    <div className="additional-work"><div><h3>More along the way.</h3><p>Other products and experiences I’ve contributed to.</p></div><div className="contribution-accordions">{additionalContributions.map(project => <details key={project.name}><summary><span>{project.name}<small>{project.focus}</small></span><span className="detail-toggle" aria-hidden="true">+</span></summary><div className="additional-work-body"><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></details>)}</div></div>
  </section>;
});
