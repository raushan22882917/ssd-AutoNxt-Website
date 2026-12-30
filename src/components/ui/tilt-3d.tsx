import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Tilts its content in 3D towards the mouse. Children can stand out from the
 * surface with the `tilt-layer` class and `--z` (see index.css).
 * Touch devices and reduced-motion users get the normal flat layout.
 */
export default function Tilt3D({
  children,
  className = "",
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees */
  max?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // currentTarget is the untilted outer box, so the reading stays stable while tilting.
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(-1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const y = Math.min(1, Math.max(-1, ((e.clientY - r.top) / r.height) * 2 - 1));
    el.style.setProperty("--tx", x.toFixed(3));
    el.style.setProperty("--ty", y.toFixed(3));
    el.dataset.tilting = "true";
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0");
    el.style.setProperty("--ty", "0");
    delete el.dataset.tilting;
  };

  return (
    <div className={`tilt-scene ${className}`} onPointerMove={onPointerMove} onPointerLeave={reset}>
      <div ref={ref} className="tilt-body h-full" style={{ "--tilt-max": `${max}deg` } as React.CSSProperties}>
        {children}
      </div>
    </div>
  );
}
