import { useEffect, useLayoutEffect, useRef, useState } from 'react';
/** Fit the greeting to the available line; publish its size for the overlapping stage. */
export function useFitHeadline<T extends HTMLElement>() {
    const ref = useRef<T>(null);
    useLayoutEffect(() => {
        const el = ref.current;
        const parent = el?.parentElement;
        if (!el || !parent)
            return;
        let disposed = false;
        const fit = () => {
            if (disposed)
                return;
            if (window.matchMedia('(min-width: 768px)').matches) {
                el.style.fontSize = '100px';
                const available = parent.clientWidth;
                if (el.offsetWidth > 0)
                    el.style.fontSize = `${100 * available / el.offsetWidth}px`;
            }
            else
                el.style.fontSize = '';
            parent.style.setProperty('--mega', getComputedStyle(el).fontSize);
        };
        fit();
        document.fonts.ready.then(fit);
        const observer = new ResizeObserver(fit);
        observer.observe(parent);
        return () => { disposed = true; observer.disconnect(); };
    }, []);
    return ref;
}
export function useTheme() {
    const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101218' : '#e8ebf1');
        try {
            localStorage.setItem('eswar-theme-v1', dark ? 'dark' : 'light');
        }
        catch { /* Private browsing can block persistence. */ }
    }, [dark]);
    return [dark, () => setDark(value => !value)] as const;
}
const scrollTargets = '[data-scroll-scene], [data-scroll-reveal]';
const clampProgress = (value: number) => Math.max(0, Math.min(1, value));

/** Sample the native scroll once per frame and write only visual progress. */
export function useScrollScenes() {
    useEffect(() => {
        let scenes = [...document.querySelectorAll<HTMLElement>(scrollTargets)];
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        const compact = window.matchMedia('(max-width: 767px)');
        let frame = 0;
        const update = () => {
            frame = 0;
            const viewport = window.innerHeight;
            const scrollTop = window.scrollY;
            const max = document.documentElement.scrollHeight - viewport;
            const pageProgress = max > 0 ? clampProgress(scrollTop / max) : 0;
            const measurements = scenes.map(scene => ({scene, bounds: scene.getBoundingClientRect()}));

            for (const {scene, bounds} of measurements) {
                if (scene.dataset.scrollScene === 'exit') {
                    const start = Math.min(viewport * .13, bounds.top + scrollTop - 20);
                    const exit = clampProgress((start - bounds.top) / Math.max(1, bounds.height * .8));
                    scene.style.setProperty('--exit', reduced.matches ? '0' : exit.toFixed(4));
                } else if (scene.hasAttribute('data-scroll-scene')) {
                    const progress = clampProgress((viewport - bounds.top) / (viewport + bounds.height));
                    scene.style.setProperty('--progress', reduced.matches ? '0.5' : progress.toFixed(4));
                }
                if (scene.hasAttribute('data-scroll-reveal')) {
                    // Small artwork and touch viewports reach their final state sooner.
                    const travel = Math.min(viewport * (compact.matches ? .29 : .43), bounds.height * .7);
                    const entry = clampProgress((viewport * .94 - bounds.top) / Math.max(1, travel));
                    scene.style.setProperty('--reveal', reduced.matches ? '1' : (entry * (2 - entry)).toFixed(4));
                }
            }
            document.documentElement.style.setProperty('--page-progress', pageProgress.toFixed(4));
        };
        const schedule = () => { if (!frame)
            frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        reduced.addEventListener('change', schedule);
        const mutations = new MutationObserver(() => {
            scenes = [...document.querySelectorAll<HTMLElement>(scrollTargets)];
            schedule();
        });
        const projects = document.querySelector('.project-list');
        if (projects) mutations.observe(projects, { childList: true });
        const layout = new ResizeObserver(schedule);
        layout.observe(document.body);
        update();
        return () => {
            mutations.disconnect();
            layout.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            reduced.removeEventListener('change', schedule);
        };
    }, []);
}
