import { useEffect, useRef } from "react";

export default function useHorizontalWheel(scrollerRef) {
  const rafRef = useRef(null);
  const targetRef = useRef(0);
  const snapTimerRef = useRef(null);
  const snappingRafRef = useRef(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    targetRef.current = scroller.scrollLeft;

    const panels = () =>
      Array.from(scroller.querySelectorAll('section[data-panel]'));

    const clampTarget = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      if (targetRef.current < 0) targetRef.current = 0;
      if (targetRef.current > max) targetRef.current = max;
    };

    const animateToTarget = () => {
      const current = scroller.scrollLeft;
      const target = targetRef.current;
      const next = current + (target - current) * 0.14;

      if (Math.abs(target - next) < 0.6) {
        scroller.scrollLeft = target;
        rafRef.current = null;
        return;
      }

      scroller.scrollLeft = next;
      rafRef.current = requestAnimationFrame(animateToTarget);
    };

    const animateSnap = (from, to) => {
      if (snappingRafRef.current) cancelAnimationFrame(snappingRafRef.current);

      const duration = 420;
      const t0 = performance.now();
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const step = (t) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = easeOutCubic(p);
        scroller.scrollLeft = from + (to - from) * eased;
        if (p < 1) {
          snappingRafRef.current = requestAnimationFrame(step);
        } else {
          snappingRafRef.current = null;
          targetRef.current = to; // allinea target
        }
      };

      snappingRafRef.current = requestAnimationFrame(step);
    };

    const snapToNearestPanel = () => {
      const ps = panels();
      if (ps.length === 0) return;

      const current = scroller.scrollLeft;
      let bestLeft = 0;
      let bestDist = Infinity;

      for (const p of ps) {
        const left = p.offsetLeft;
        const dist = Math.abs(left - current);
        if (dist < bestDist) {
          bestDist = dist;
          bestLeft = left;
        }
      }

      // snap morbido
      animateSnap(current, bestLeft);
    };

    const scheduleSnap = () => {
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
      snapTimerRef.current = setTimeout(() => {
        snapToNearestPanel();
      }, 140); // dopo che smetti di scrollare
    };

    const onWheel = (e) => {
      if (e.ctrlKey) return;

      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;

      e.preventDefault();

      // interrompi snap se l’utente riprende a scrollare
      if (snappingRafRef.current) {
        cancelAnimationFrame(snappingRafRef.current);
        snappingRafRef.current = null;
      }

      targetRef.current += delta * 1.0;
      clampTarget();

      if (!rafRef.current) rafRef.current = requestAnimationFrame(animateToTarget);
      scheduleSnap();
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (snappingRafRef.current) cancelAnimationFrame(snappingRafRef.current);
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    };
  }, [scrollerRef]);
}
