import {useEffect, useRef, useState, type RefObject} from 'react';
import {faces, releaseFaces, rig, type FaceKey} from './content';
import {FaceEngine} from './engine';

export type Mood = {face: FaceKey; patience: number; pulls: number};
type Props = {
  stageRef: RefObject<HTMLDivElement | null>;
  discColor: string;
  onMood: (mood: Mood) => void;
};
/** Neutral time after a release before he goes back to just watching the cursor. */
const HOLD_MS = 5000;

function load(src: string) {
  return new Promise<HTMLImageElement | null>(resolve => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}
/** Which face a grab pulls, by where it lands. */
function grabFace(u: number, v: number): FaceKey {
  const side = Math.abs(u - 0.5);
  if (v < rig.hairLine || (side > rig.sides && v < 0.6)) return 'g_ouch';
  if (side > 0.07 && v > 0.44 && v < 0.66) return 'g_squish';
  return 'g_grimace';
}

type Down = {t: number; x: number; y: number; moved: number; u: number; v: number};

/**
 * Full-hero canvas plus a hit layer over the stage. The canvas never takes
 * pointer events, so the stretched face can spill over the copy without
 * blocking it; grabs only start on opaque pixels of the cut-out.
 */
export function FaceCanvas({stageRef, discColor, onMood}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hitRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const surpriseRef = useRef<(() => void) | null>(null);
  const onMoodRef = useRef(onMood);
  onMoodRef.current = onMood;
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fallbackFace, setFallbackFace] = useState<FaceKey>('base');

  useEffect(() => {
    const canvas = canvasRef.current!;
    const hit = hitRef.current!;
    const ring = ringRef.current!;
    let engine: FaceEngine | null = null;
    let disposed = false;
    const cleanups: (() => void)[] = [];
    const stage = {x: 0, y: 0, size: 1};
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layout = () => {
      const element = stageRef.current;
      if (!element || disposed) return;
      const c = canvas.getBoundingClientRect();
      const r = element.getBoundingClientRect();
      Object.assign(stage, {x: r.left - c.left, y: r.top - c.top, size: r.width});
      Object.assign(hit.style, {left: `${stage.x}px`, top: `${stage.y}px`, width: `${stage.size}px`, height: `${stage.size}px`});
      engine?.resize(c.width, c.height, Math.min(window.devicePixelRatio || 1, 2));
      engine?.setStage(stage);
    };
    layout();

    (async () => {
      const keys = Object.keys(faces) as FaceKey[];
      const loaded = await Promise.all(keys.map(key => load(faces[key].src)));
      if (disposed) return;
      const base = loaded[0];
      if (!base) { setFailed(true); return; }
      // Expressions that fail to load fall back to the base face.
      const images = new Map<string, HTMLImageElement>();
      const available = new Set<FaceKey>();
      keys.forEach((key, i) => {
        images.set(key, loaded[i] ?? base);
        if (loaded[i]) available.add(key);
      });
      try { engine = new FaceEngine(canvas, images, 'base', discColor); }
      catch { setFailed(true); return; }
      const e = engine;
      e.setReducedMotion(reducedMotion.matches);
      layout();
      e.start();
      e.warm();
      setReady(true);

      // --- director -------------------------------------------------------
      let face: FaceKey = 'base';
      let mode: 'neutral' | 'held' | 'after' = 'neutral';
      let afterAt = 0, pulls = 0;
      let lastRelease: FaceKey | null = null;
      let cursor: {x: number; y: number} | null = null;
      const downs = new Map<number, Down>();
      let reported = '';
      const report = () => {
        const mood = {face, patience: Math.round((1 - e.flush) * 100), pulls};
        hit.dataset.face = face;
        hit.dataset.pointers = String(downs.size);
        hit.dataset.stretch = e.stretch.toFixed(3);
        hit.dataset.patience = String(mood.patience);
        const key = `${mood.face}|${mood.patience}|${mood.pulls}`;
        if (key !== reported) { reported = key; onMoodRef.current(mood); }
      };
      // A missing grab face borrows the grimace; anything else falls back to base.
      const resolve = (key: FaceKey): FaceKey => available.has(key) ? key : key.startsWith('g_') && available.has('g_grimace') ? 'g_grimace' : 'base';
      const show = (key: FaceKey) => {
        face = resolve(key);
        e.setFace(face);
        report();
      };
      // Idle: the eyes follow the cursor; hovering the nose makes him cross-eyed.
      const neutralFace = (): FaceKey => {
        if (!cursor) return 'base';
        const p = e.pick(cursor.x, cursor.y);
        if (p && Math.hypot(p.u - rig.nose.x, p.v - rig.nose.y) < rig.nose.r * 1.4) return 'x_cross';
        const dx = (cursor.x - (stage.x + stage.size / 2)) / stage.size;
        if (dx < -0.42) return 'l_left';
        if (dx > 0.42) return 'l_right';
        return 'base';
      };
      const local = (clientX: number, clientY: number) => {
        const c = canvas.getBoundingClientRect();
        return {x: clientX - c.left, y: clientY - c.top};
      };
      const setRing = (event: PointerEvent, over: boolean) => {
        if (event.pointerType !== 'mouse') return;
        ring.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
        const on = over || e.held;
        ring.dataset.on = on ? '1' : '';
        ring.dataset.held = e.held ? '1' : '';
        hit.style.cursor = on ? 'none' : '';
      };
      const begin = (id: number, x: number, y: number) => {
        layout();
        const p = local(x, y);
        const at = e.pick(p.x, p.y);
        if (!at || !e.grab(id, at.u, at.v, p.x, p.y)) return false;
        // Interaction is an explicit wake signal after a viewport/visibility change.
        // IntersectionObserver delivery can lag behind a restored hero viewport.
        e.start();
        downs.set(id, {t: performance.now(), x: p.x, y: p.y, moved: 0, u: at.u, v: at.v});
        if (downs.size === 1) show(grabFace(at.u, at.v));
        mode = 'held';
        report();
        return true;
      };
      const move = (id: number, x: number, y: number) => {
        const down = downs.get(id);
        if (!down) return;
        const p = local(x, y);
        down.moved = Math.max(down.moved, Math.hypot(p.x - down.x, p.y - down.y));
        e.drag(id, p.x, p.y);
      };
      const finish = (id: number, cancelled = false) => {
        const down = downs.get(id);
        if (!down) return;
        downs.delete(id);
        e.release(id);
        if (downs.size) { report(); return; }
        const tap = !cancelled && performance.now() - down.t < 240 && down.moved < 8;
        if (tap) { e.poke(down.u, down.v); show('x_shock'); }
        else if (!cancelled) {
          pulls += 1;
          let next: FaceKey;
          if (e.flush > 0.8) next = 'x_dizzy';
          else {
            const pool = releaseFaces.filter(key => key !== lastRelease && available.has(key));
            next = pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'base';
          }
          lastRelease = next;
          show(next);
        }
        mode = 'after';
        afterAt = performance.now();
        report();
      };

      const onDown = (event: PointerEvent) => {
        // Touch is handled by non-passive touch listeners so only opaque starts
        // block native scrolling; a blanket touch-action:none would trap corners.
        if (event.pointerType === 'touch' || (event.pointerType === 'mouse' && event.button !== 0)) return;
        if (!begin(event.pointerId, event.clientX, event.clientY)) return;
        event.preventDefault();
        hit.setPointerCapture(event.pointerId);
        setRing(event, true);
      };
      const onMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        move(event.pointerId, event.clientX, event.clientY);
        const p = local(event.clientX, event.clientY);
        setRing(event, !!e.pick(p.x, p.y));
      };
      const onUp = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return;
        finish(event.pointerId, event.type === 'pointercancel' || event.type === 'lostpointercapture');
        const p = local(event.clientX, event.clientY);
        setRing(event, !!e.pick(p.x, p.y));
      };
      const touchId = (id: number) => id + 1_000_000;
      const onTouchStart = (event: TouchEvent) => {
        let captured = false;
        for (const touch of Array.from(event.changedTouches)) {
          if (begin(touchId(touch.identifier), touch.clientX, touch.clientY)) captured = true;
        }
        if (captured && event.cancelable) event.preventDefault();
      };
      const onTouchMove = (event: TouchEvent) => {
        let tracked = false;
        for (const touch of Array.from(event.changedTouches)) {
          const id = touchId(touch.identifier);
          if (downs.has(id)) { move(id, touch.clientX, touch.clientY); tracked = true; }
        }
        if (tracked && event.cancelable) event.preventDefault();
      };
      const onTouchEnd = (event: TouchEvent) => {
        for (const touch of Array.from(event.changedTouches)) finish(touchId(touch.identifier), event.type === 'touchcancel');
      };
      const onWindowMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        cursor = local(event.clientX, event.clientY);
        if (mode === 'neutral') {
          const next = neutralFace();
          if (next !== face) show(next);
        }
      };
      const onLeave = () => { if (!e.held) ring.dataset.on = ''; };
      const onBlur = () => {
        [...downs.keys()].forEach(id => finish(id, true));
        ring.dataset.on = '';
        ring.dataset.held = '';
      };
      const onReduce = () => e.setReducedMotion(reducedMotion.matches);
      const onContextLost = (event: Event) => {
        event.preventDefault();
        e.stop();
        setReady(false);
        setFailed(true);
      };
      surpriseRef.current = () => {
        if (e.held) return;
        e.start();
        e.poke(rig.nose.x, rig.nose.y);
        pulls += 1;
        const pool = releaseFaces.filter(key => key !== face && available.has(key));
        show(pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'x_shock');
        mode = 'after';
        afterAt = performance.now();
      };
      hit.addEventListener('pointerdown', onDown);
      hit.addEventListener('pointermove', onMove);
      hit.addEventListener('pointerup', onUp);
      hit.addEventListener('pointercancel', onUp);
      hit.addEventListener('lostpointercapture', onUp);
      hit.addEventListener('pointerleave', onLeave);
      hit.addEventListener('touchstart', onTouchStart, {passive: false});
      hit.addEventListener('touchmove', onTouchMove, {passive: false});
      hit.addEventListener('touchend', onTouchEnd);
      hit.addEventListener('touchcancel', onTouchEnd);
      canvas.addEventListener('webglcontextlost', onContextLost);
      window.addEventListener('pointermove', onWindowMove, {passive: true});
      window.addEventListener('blur', onBlur);
      reducedMotion.addEventListener('change', onReduce);
      const timer = window.setInterval(() => {
        if (mode === 'after' && !e.held && performance.now() - afterAt > HOLD_MS) {
          mode = 'neutral'; show(neutralFace());
        }
        report();
      }, 120);
      // Only run the loop while the hero is on screen and the tab is visible.
      let onScreen = true;
      const visibility = () => onScreen && !document.hidden ? e.start() : e.stop();
      const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; visibility(); });
      io.observe(canvas);
      document.addEventListener('visibilitychange', visibility);
      report();
      cleanups.push(() => {
        surpriseRef.current = null;
        hit.removeEventListener('pointerdown', onDown);
        hit.removeEventListener('pointermove', onMove);
        hit.removeEventListener('pointerup', onUp);
        hit.removeEventListener('pointercancel', onUp);
        hit.removeEventListener('lostpointercapture', onUp);
        hit.removeEventListener('pointerleave', onLeave);
        hit.removeEventListener('touchstart', onTouchStart);
        hit.removeEventListener('touchmove', onTouchMove);
        hit.removeEventListener('touchend', onTouchEnd);
        hit.removeEventListener('touchcancel', onTouchEnd);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        window.removeEventListener('pointermove', onWindowMove);
        window.removeEventListener('blur', onBlur);
        reducedMotion.removeEventListener('change', onReduce);
        document.removeEventListener('visibilitychange', visibility);
        window.clearInterval(timer);
        io.disconnect();
        e.destroy();
      });
    })();

    const ro = new ResizeObserver(layout);
    ro.observe(canvas);
    if (stageRef.current) ro.observe(stageRef.current);
    document.fonts?.ready.then(layout);
    return () => {
      disposed = true;
      ro.disconnect();
      cleanups.forEach(cleanup => cleanup());
    };
  }, [stageRef, discColor]);

  const surprise = () => {
    if (!failed) { surpriseRef.current?.(); return; }
    const key = fallbackFace === 'x_tongue' ? 'x_laugh' : 'x_tongue';
    setFallbackFace(key);
    onMoodRef.current({face: key, patience: 100, pulls: 1});
  };

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="face-canvas" style={{pointerEvents: 'none', position: 'absolute', inset: 0, zIndex: 20, width: '100%', height: '100%'}} />
      <div ref={hitRef} role="img" aria-label="Interactive portfolio mascot. Grab and stretch the face." data-ready={ready} data-fallback={failed} className="face-hit" style={{position: 'absolute', zIndex: 30, userSelect: 'none', WebkitUserSelect: 'none'}}>
        {(!ready || failed) && (
          <div className="face-fallback" aria-hidden style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
            <div style={{position: 'absolute', borderRadius: '50%', background: discColor, left: `${(rig.disc.x - rig.disc.r) * 100}%`, top: `${(rig.disc.y - rig.disc.r) * 100}%`, width: `${rig.disc.r * 200}%`, height: `${rig.disc.r * 200}%`}} />
            <img src={faces[fallbackFace].src} alt="" draggable={false} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', maskImage: 'linear-gradient(to bottom, #000 58%, transparent 58%), radial-gradient(circle closest-side at 50% 58%, #000 97.5%, transparent 98%)'}} />
          </div>
        )}
      </div>
      <div ref={ringRef} aria-hidden className="grab-ring" />
      <button type="button" className="mascot-surprise" onClick={surprise} disabled={!ready && !failed}>Surprise the mascot <span aria-hidden>↗</span></button>
    </>
  );
}
