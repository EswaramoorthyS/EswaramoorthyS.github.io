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
/** Scroll is native; only the artwork responds, with no React render on each frame. */
export function useScrollScenes() {
    useEffect(() => {
        let scenes = [...document.querySelectorAll<HTMLElement>('[data-scroll-scene]')];
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        const update = () => {
            frame = 0;
            const viewport = window.innerHeight;
            scenes.forEach(scene => {
                const bounds = scene.getBoundingClientRect();
                if (bounds.bottom < -viewport || bounds.top > viewport * 2)
                    return;
                const progress = Math.max(0, Math.min(1, (viewport - bounds.top) / (viewport + bounds.height)));
                scene.style.setProperty('--progress', reduced.matches ? '0.5' : progress.toFixed(4));
            });
            const max = document.documentElement.scrollHeight - viewport;
            document.documentElement.style.setProperty('--page-progress', `${max > 0 ? window.scrollY / max : 0}`);
        };
        const schedule = () => { if (!frame)
            frame = requestAnimationFrame(update); };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        reduced.addEventListener('change', schedule);
        const mutations = new MutationObserver(() => {
            scenes = [...document.querySelectorAll<HTMLElement>('[data-scroll-scene]')];
            schedule();
        });
        mutations.observe(document.querySelector('.project-list')!, { childList: true });
        update();
        return () => {
            mutations.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            reduced.removeEventListener('change', schedule);
        };
    }, []);
}
