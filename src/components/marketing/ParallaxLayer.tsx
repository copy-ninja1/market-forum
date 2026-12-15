import { useEffect, useRef, type ReactNode } from "react";


type ParallaxLayerProps = {
  readonly speed?: number;
  readonly className?: string;
  readonly children: ReactNode;
};

type RegisteredLayer = {
  readonly node: HTMLDivElement;
  speed: number;
};

const layers = new Set<RegisteredLayer>();
let frame = 0;
let listening = false;

function updateAll() {
  frame = 0;
  const viewportCenter = window.innerHeight / 2;
  for (const layer of layers) {
    const rect = layer.node.getBoundingClientRect();
    const delta = rect.top + rect.height / 2 - viewportCenter;
    layer.node.style.transform = `translate3d(0, ${(-delta * layer.speed).toFixed(2)}px, 0)`;
  }
}

function onScrollOrResize() {
  if (frame !== 0) {
    return;
  }
  frame = window.requestAnimationFrame(updateAll);
}

function startListening() {
  if (listening) {
    return;
  }
  listening = true;
  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize);
}

function stopListening() {
  if (!listening) {
    return;
  }
  listening = false;
  window.removeEventListener("scroll", onScrollOrResize);
  window.removeEventListener("resize", onScrollOrResize);
  if (frame !== 0) {
    window.cancelAnimationFrame(frame);
    frame = 0;
  }
}

function shouldDisableMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(max-width: 767px)").matches
  );
}

/**
 * Shifts a layer against scroll using one shared scroll listener for all
 * layers. Disabled on small screens and when the user prefers reduced motion.
 */
export function ParallaxLayer({ speed = 0.14, className, children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || shouldDisableMotion()) {
      return;
    }

    const layer: RegisteredLayer = { node, speed };
    layers.add(layer);
    startListening();
    updateAll();

    return () => {
      layers.delete(layer);
      if (layers.size === 0) {
        stopListening();
      }
    };
  }, [speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
