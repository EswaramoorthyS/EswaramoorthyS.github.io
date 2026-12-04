import { memo, useEffect, useRef } from 'react';
import { experience } from '../data/portfolio';
import './career.css';
/** Mark the nearest in-view role without putting scroll positions in React state. */
function useCareerProgress() {
    const ref = useRef<HTMLOListElement>(null);
    useEffect(() => {
        const list = ref.current;
        if (!list)
            return;
        const roles = [...list.querySelectorAll<HTMLElement>('[data-experience]')];
        const details = roles.map(role => role.querySelector<HTMLElement>('.career-details')!);
        let frame = 0;
        const update = () => {
            frame = 0;
            const viewport = window.innerHeight;
            const target = viewport * .45;
            const bounds = roles.map(role => role.getBoundingClientRect());
            const detailBounds = details.map(detail => detail.getBoundingClientRect());
            const railLength = bounds[bounds.length - 1].top - bounds[0].top;
            const railTravel = Math.max(0, Math.min(railLength, target - bounds[0].top - 10));
            list.style.setProperty('--rail-length', `${railLength}px`);
            list.style.setProperty('--rail-progress', String(railLength ? railTravel / railLength : 0));

            let closest: HTMLElement | undefined;
            let distance = Infinity;
            bounds.forEach(({top, bottom, height}, index) => {
                const role = roles[index];
                const detail = detailBounds[index];
                // Reveal the details themselves, not the earlier date/title above them.
                if (role.dataset.experienceSeen === 'false' && detail.top < viewport * .92 && detail.bottom > 0) {
                    role.dataset.experienceSeen = 'true';
                }
                if (top < viewport * .88 && bottom > 0) {
                    const next = Math.abs(top + Math.min(height * .35, 100) - target);
                    if (next < distance) {
                        distance = next;
                        closest = role;
                    }
                }
            });
            for (const role of roles) {
                const active = String(role === closest);
                if (role.dataset.experienceActive !== active) role.dataset.experienceActive = active;
            }
        };
        const schedule = () => { if (!frame)
            frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        const layout = new ResizeObserver(schedule);
        layout.observe(document.body);
        update();
        return () => {
            layout.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);
    return ref;
}
export const Career = memo(function Career() {
    const listRef = useCareerProgress();
    return <section id="experience" className="career-section" aria-labelledby="experience-heading">
    <div className="career-intro"><p className="section-note">Experience, in context</p><h2 id="experience-heading">The work<br /> behind<br /> the work.</h2><p>From first interfaces to full-stack delivery and technical leadership. Every role has added a different perspective.</p><a href="#career-optum" className="career-current-link"><span aria-hidden="true">↳</span> Currently at Optum</a><span className="career-note">6+ years of building, learning,<br />and connecting the pieces.</span></div>
    <ol ref={listRef} className="career-timeline" aria-label="Professional experience">{experience.map(role => <li key={role.id} className="career-item" data-experience data-experience-active="false" data-experience-seen="false"><span className="career-marker" aria-hidden="true"/><article id={`career-${role.id}`} className="career-role" aria-labelledby={`career-title-${role.id}`}><div className="career-date"><span><time dateTime={role.start}>{role.period.split(' — ')[0]}</time> — {role.end ? <time dateTime={role.end}>{role.period.split(' — ')[1]}</time> : 'Present'}</span>{role.current ? <span className="career-current-badge">Current role</span> : null}</div><h3 id={`career-title-${role.id}`}>{role.position}</h3><div className="career-company">{role.website && !role.assignment ? <a href={role.website} target="_blank" rel="noopener noreferrer" aria-label={`${role.company} website`}>{role.company}<span aria-hidden="true">↗</span></a> : <span>{role.company}</span>}</div>{role.assignment ? <p className="career-assignment">{role.website ? <a href={role.website} target="_blank" rel="noopener noreferrer" aria-label={role.websiteLabel}>{role.assignment} <span aria-hidden="true">↗</span></a> : role.assignment}</p> : null}{role.location ? <p className="career-location">{role.location}, India</p> : null}<div className="career-details"><ul>{role.points.map(point => <li key={point}>{point}</li>)}</ul><div className="project-tags">{role.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article></li>)}</ol>
  </section>;
});
