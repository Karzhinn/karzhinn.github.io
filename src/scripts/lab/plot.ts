/** Shared canvas plumbing for the demos: sizing, theme colours, shapes, motion and pointer input. */

type Domain = { x: [number, number]; y: [number, number] };
type XY = { x: number; y: number };

const PAD = 14;
const FONT = "12px 'Inter Variable', Inter, system-ui, sans-serif";
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

/* Colours are read once per theme; asking the DOM for every point on every frame is too slow. */
const colors = new Map<string, string>();
window.addEventListener('themechange', () => colors.clear());

export function color(name: string) {
  let value = colors.get(name);
  if (value === undefined) {
    value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    colors.set(name, value);
  }
  return value;
}

/** Class and cluster colours. Each one also has its own shape, so colour is never the only cue. */
export const series = (i: number) => color(`--lab-${i + 1}`);

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Overshoots a little before settling: for things that pop into place. */
export const spring = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

/**
 * One animation at a time: starting another replaces the running one. `update` receives 0 to 1,
 * and the returned promise settles when it has finished or been replaced.
 */
export function animator() {
  let cancel = () => {};
  return (duration: number, update: (t: number) => void) => {
    cancel();
    if (reduced.matches) {
      update(1);
      return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
      let frame = 0;
      const begin = performance.now();
      const end = () => {
        cancelAnimationFrame(frame);
        clearTimeout(fallback);
        resolve();
      };
      /* Frames stop in hidden tabs, so a timer makes sure the final state is still drawn. */
      const fallback = setTimeout(() => {
        update(1);
        end();
      }, duration + 120);
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - begin) / duration));
        update(t);
        if (t < 1) frame = requestAnimationFrame(tick);
        else end();
      };
      cancel = () => {
        update(1);
        end();
      };
      update(0);
      frame = requestAnimationFrame(tick);
    });
  };
}

export function createPlot(canvas: HTMLCanvasElement, domain: Domain, draw: () => void) {
  const context = canvas.getContext('2d')!;
  let width = 0;
  let height = 0;
  let ring: (XY & { t: number }) | null = null;
  const pulse = animator();

  const sx = (x: number) => PAD + ((x - domain.x[0]) / (domain.x[1] - domain.x[0])) * (width - 2 * PAD);
  const sy = (y: number) => height - PAD - ((y - domain.y[0]) / (domain.y[1] - domain.y[0])) * (height - 2 * PAD);

  const redraw = () => {
    if (!width) return;
    context.clearRect(0, 0, width, height);

    context.fillStyle = color('--line-2');
    for (let x = PAD; x < width; x += 28) for (let y = PAD; y < height; y += 28) context.fillRect(x, y, 1.5, 1.5);

    context.font = FONT;
    context.textAlign = 'left';
    draw();

    if (ring && ring.t < 1) {
      context.globalAlpha = 1 - ring.t;
      context.strokeStyle = color('--text');
      context.lineWidth = 2;
      context.beginPath();
      context.arc(sx(ring.x), sy(ring.y), 6 + easeOut(ring.t) * 26, 0, Math.PI * 2);
      context.stroke();
      context.globalAlpha = 1;
    }
  };

  const resize = () => {
    const ratio = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    redraw();
  };

  new ResizeObserver(resize).observe(canvas);
  window.addEventListener('themechange', redraw);

  return {
    context,
    sx,
    sy,
    redraw,
    get width() {
      return width;
    },
    get height() {
      return height;
    },
    /** Pointer position in data units. */
    at(event: MouseEvent): XY {
      const rect = canvas.getBoundingClientRect();
      const px = event.clientX - rect.left - canvas.clientLeft;
      const py = event.clientY - rect.top - canvas.clientTop;
      return {
        x: domain.x[0] + ((px - PAD) / (width - 2 * PAD)) * (domain.x[1] - domain.x[0]),
        y: domain.y[0] + ((height - PAD - py) / (height - 2 * PAD)) * (domain.y[1] - domain.y[0]),
      };
    },
    /** A ring that spreads from the spot just tapped. */
    ripple(at: XY) {
      pulse(520, (t) => {
        ring = { ...at, t };
        redraw();
      });
    },
  };
}

type Plot = ReturnType<typeof createPlot>;

/**
 * Taps and drags. A mouse or pen can drag the handle found by `grab`. Touch only taps,
 * so that swiping over a chart still scrolls the page.
 */
export function pointer(
  canvas: HTMLCanvasElement,
  plot: Plot,
  handlers: { tap: (at: XY) => void; grab?: (at: XY) => boolean; drag?: (at: XY) => void },
) {
  let dragging = false;
  let moved = false;
  /* "Near" means within 22 pixels on screen. */
  const near = (event: PointerEvent) => {
    const at = plot.at(event);
    return event.pointerType !== 'touch' && handlers.grab?.(at) ? at : null;
  };

  canvas.addEventListener('pointerdown', (event) => {
    moved = false;
    dragging = near(event) !== null;
    if (dragging) canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragging) {
      moved = true;
      handlers.drag?.(plot.at(event));
    }
    canvas.style.cursor = dragging ? 'grabbing' : near(event) ? 'grab' : 'crosshair';
  });
  const release = () => (dragging = false);
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('click', (event) => {
    if (moved) return;
    const at = plot.at(event);
    handlers.tap(at);
    plot.ripple(at);
  });
}

/** circle, square, triangle, diamond, pentagon, upside-down triangle */
export function marker(context: CanvasRenderingContext2D, shape: number, x: number, y: number, r: number) {
  if (r <= 0) return;
  context.beginPath();
  if (shape === 0) context.arc(x, y, r, 0, Math.PI * 2);
  else if (shape === 1) context.rect(x - r * 0.88, y - r * 0.88, r * 1.76, r * 1.76);
  else {
    const sides = shape === 3 ? 4 : shape === 4 ? 5 : 3;
    const turn = shape === 5 ? Math.PI / 2 : -Math.PI / 2;
    for (let i = 0; i < sides; i++) {
      const a = turn + (i / sides) * Math.PI * 2;
      context.lineTo(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3);
    }
    context.closePath();
  }
  context.fill();
}

/** A larger marker with an outline and a soft halo, for the thing being watched. */
export function hero(context: CanvasRenderingContext2D, shape: number, x: number, y: number, fill: string, r = 8) {
  if (r <= 0) return;
  context.fillStyle = fill;
  context.globalAlpha = 0.2;
  context.beginPath();
  context.arc(x, y, r * 2.4, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;
  context.fillStyle = color('--text');
  marker(context, shape, x, y, r * 1.4);
  context.fillStyle = fill;
  marker(context, shape, x, y, r);
}

/**
 * Repeats `step` until it returns false, waiting for each step's animation before the next.
 * Stops itself when the demo is out of sight.
 */
export function createPlayer(button: HTMLButtonElement, step: () => boolean | Promise<boolean>, pause: number) {
  let run = 0;
  const stop = () => {
    run = 0;
    button.textContent = 'Play';
  };
  let runs = 0;
  button.addEventListener('click', async () => {
    if (run) return stop();
    const mine = (run = ++runs);
    button.textContent = 'Pause';
    while (run === mine) {
      const more = await step();
      if (run !== mine) return;
      if (!more) return stop();
      await new Promise((resolve) => setTimeout(resolve, pause));
    }
  });
  document.addEventListener('visibilitychange', () => document.hidden && stop());
  new IntersectionObserver(([entry]) => !entry.isIntersecting && stop()).observe(button.closest('.demo')!);
  return { stop };
}

const written = new WeakMap<Element, string>();
export function write(element: Element, html: string) {
  if (written.get(element) === html) return;
  written.set(element, html);
  element.innerHTML = html;
}

export const $ = <T extends Element = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
