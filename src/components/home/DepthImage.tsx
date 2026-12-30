import { useEffect, useRef } from "react";

/**
 * Turns a flat hero photo into a 3D scene without changing the picture itself.
 *
 * Layers per photo (same size as the photo):
 *  - src:   the original image; also supplies the pixels of the tractor in front
 *  - bgSrc: the same image with the tractor removed, seen when the tractor shifts
 *  - mapSrc: R = scenery depth, G = tractor depth, B = tractor cut-out mask
 *
 * The plain <img> underneath stays in place, so anything that can't run WebGL
 * (or prefers reduced motion) keeps seeing the original photo.
 */

const VERT = `
attribute vec2 p;
varying vec2 v;
void main() { v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D uImg, uBg, uMap;
uniform vec2 uCover, uShift;
void main() {
  vec2 uv = (v - 0.5) * uCover + 0.5;
  // Pin the borders so nothing beyond the photo's edge is ever revealed.
  vec2 edge = smoothstep(vec2(0.0), vec2(0.07), min(uv, 1.0 - uv));
  vec2 shift = uShift * edge.x * edge.y;
  // Iterate so each pixel uses the depth of the point that lands on it.
  vec2 b = uv, f = uv;
  for (int i = 0; i < 3; i++) {
    b = uv - shift * (texture2D(uMap, b).r * 2.0 - 1.0);
    f = uv - shift * (texture2D(uMap, f).g * 2.0 - 1.0);
  }
  vec3 back = texture2D(uBg, b).rgb;
  vec3 front = texture2D(uImg, f).rgb;
  float a = smoothstep(0.15, 0.85, texture2D(uMap, f).b);
  gl_FragColor = vec4(mix(back, front, a), 1.0);
}
`;

/** Largest shift of the nearest/farthest layers, as a fraction of the image. */
const SHIFT_X = 0.016;
const SHIFT_Y = 0.007;

function loadImage(src: string) {
  const img = new Image();
  img.src = src;
  return img.decode().then(() => img);
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

type DepthImageProps = {
  src: string;
  bgSrc: string;
  mapSrc: string;
  /** Only the visible slide animates. */
  active: boolean;
  className?: string;
};

export default function DepthImage({ src, bgSrc, mapSrc, active, className = "" }: DepthImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    activeRef.current = active;
    if (active) wakeRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.location.port === "3002") return; // 3002 = build-time prerender
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let raf = 0;
    let onScreen = true;
    let teardown = () => {};

    const start = async () => {
      const images = await Promise.all([src, bgSrc, mapSrc].map(loadImage));
      if (disposed) return;
      const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
      const program = gl && createProgram(gl);
      if (!gl || !program) return;

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      // The map holds data, not colour: keep the browser from colour-managing it.
      gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      ["uImg", "uBg", "uMap"].forEach((name, i) => {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, images[i]);
        gl.uniform1i(gl.getUniformLocation(program, name), i);
      });
      const uCover = gl.getUniformLocation(program, "uCover");
      const uShift = gl.getUniformLocation(program, "uShift");

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        // Same crop as object-fit: cover
        const ratio = w / h / (images[0].naturalWidth / images[0].naturalHeight);
        gl.uniform2f(uCover, Math.min(1, ratio), Math.min(1, 1 / ratio));
      };

      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      let pointerInside = false;
      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType === "touch") return;
        const r = canvas.getBoundingClientRect();
        pointerInside = e.clientY >= r.top && e.clientY <= r.bottom;
        if (!pointerInside) return;
        target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      };

      const frame = (now: number) => {
        raf = 0;
        if (disposed) return;
        if (!pointerInside) {
          // No pointer (or touch device): a slow camera drift keeps the depth visible.
          target.x = Math.sin(now / 2400);
          target.y = Math.cos(now / 3100) * 0.5;
        }
        current.x += (target.x - current.x) * 0.06;
        current.y += (target.y - current.y) * 0.06;
        gl.uniform2f(uShift, -current.x * SHIFT_X, -current.y * SHIFT_Y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.style.opacity = "1";
        wake();
      };
      const wake = () => {
        if (!raf && !disposed && onScreen && activeRef.current) raf = requestAnimationFrame(frame);
      };
      wakeRef.current = wake;

      const resizeObserver = new ResizeObserver(() => {
        resize();
        // Resizing clears the canvas; repaint now so a paused slide never goes black.
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      });
      resizeObserver.observe(canvas);
      const visibility = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        wake();
      });
      visibility.observe(canvas);
      const onContextLost = () => {
        disposed = true;
        canvas.style.opacity = "0"; // reveals the original <img>
      };
      canvas.addEventListener("webglcontextlost", onContextLost);
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      teardown = () => {
        resizeObserver.disconnect();
        visibility.disconnect();
        canvas.removeEventListener("webglcontextlost", onContextLost);
        window.removeEventListener("pointermove", onPointerMove);
        wakeRef.current = () => {};
      };
      resize();
      wake();
    };

    // Wait for the page to finish loading so the extra layers never delay the first paint.
    const begin = () => { start().catch(() => { /* keep the original photo */ }); };
    if (document.readyState === "complete") begin();
    else window.addEventListener("load", begin, { once: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("load", begin);
      teardown();
    };
  }, [src, bgSrc, mapSrc]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-500 ${className}`}
      style={{ opacity: 0 }}
    />
  );
}
