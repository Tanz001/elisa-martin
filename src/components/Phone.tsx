import React, { useEffect, useRef } from 'react';
import type { Pose } from './phone3d';

/** Draws the handset. `pose` is mutated by scroll timelines and read every frame. */
export const Phone: React.FC<{ pose: Pose; hang?: boolean; className?: string }> = ({ pose, hang = false, className }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, last = 0, gone = false, visible = false;
    let clean = () => {};

    // three.js is the heavy part of the page, so it loads after the first words show
    import('./phone3d').then(({ createPhone }) => {
      if (gone) return;
      let phone: ReturnType<typeof createPhone>;
      try {
        phone = createPhone(canvas, hang);
      } catch {
        return; // no WebGL: the page still reads fine without the handset
      }
      const ptr = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
      const paint = (dt: number) => phone.frame(pose, dt, ptr);
      const loop = (now: number) => {
        raf = 0;
        if (!visible) return;
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.033, (now - last) / 1000);
        last = now;
        ptr.x += (aim.x - ptr.x) * 0.06;
        ptr.y += (aim.y - ptr.y) * 0.06;
        paint(dt);
      };
      const size = new ResizeObserver(() => {
        if (!canvas.clientWidth) return;
        phone.resize(canvas.clientWidth, canvas.clientHeight);
        paint(0.016);
      });
      size.observe(canvas);
      const seen = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting && !still;
        if (visible && !raf) {
          last = performance.now();
          raf = requestAnimationFrame(loop);
        }
      });
      seen.observe(canvas);
      let px = 0;
      const move = (e: PointerEvent) => {
        if (still || !visible) return;
        aim.x = (e.clientX / window.innerWidth) * 2 - 1;
        aim.y = (e.clientY / window.innerHeight) * 2 - 1;
        if (hang) phone.push(Math.max(-0.25, Math.min(0.25, (e.clientX - px) * 0.004)));
        px = e.clientX;
      };
      window.addEventListener('pointermove', move, { passive: true });
      canvas.classList.add('on');
      clean = () => {
        size.disconnect();
        seen.disconnect();
        window.removeEventListener('pointermove', move);
        phone.dispose();
      };
    });

    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      clean();
    };
  }, [pose, hang]);

  return <canvas ref={ref} className={`phone ${className ?? ''}`} aria-hidden="true" />;
};
