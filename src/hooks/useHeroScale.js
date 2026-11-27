import { useEffect, useRef } from 'react';

// The hero is a 1440 × 840 collage in Figma. This hook measures the hero's
// width and exposes two CSS variables so the collage scales like an image:
//   --s   desktop scale  (width / 1440)
//   --sm  mobile scale   (width / 1000, showing only the butterfly half)
export default function useHeroScale() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const update = () => {
      const w = el.clientWidth;
      el.style.setProperty('--s', Math.min(w / 1440, 1.15).toFixed(4));
      el.style.setProperty('--sm', (w / 1000).toFixed(4));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return ref;
}
