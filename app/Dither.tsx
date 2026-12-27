import { useEffect, useRef } from "react";

// Ordered thresholds keep nearby dots apart as the tone changes.
const bayer = [
   0, 32,  8, 40,  2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44,  4, 36, 14, 46,  6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
   3, 35, 11, 43,  1, 33,  9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47,  7, 39, 13, 45,  5, 37,
  63, 31, 55, 23, 61, 29, 53, 21,
].map((value) => (value + 0.5) / 64);

export default function Dither({
  photo,
  dark,
}: {
  photo: string;
  dark: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const image = new Image();

    function render() {
      window.clearInterval(timer);
      const pixel = Math.max(
        1 / window.devicePixelRatio,
        canvas.clientWidth / 2400,
        canvas.clientHeight / 1800,
      );
      const w = (canvas.width = Math.ceil(canvas.clientWidth / pixel));
      const h = (canvas.height = Math.ceil(canvas.clientHeight / pixel));
      if (!w || !h) return;
      const density = new Float32Array(w * h);
      if (image.naturalWidth) {
        const scale = Math.max(w / image.width, h / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        ctx!.drawImage(image, (w - width) / 2, (h - height) / 2, width, height);
        const pixels = ctx!.getImageData(0, 0, w, h).data;
        for (let i = 0; i < density.length; i++) {
          const j = i * 4;
          const light =
            (0.2126 * pixels[j] +
              0.7152 * pixels[j + 1] +
              0.0722 * pixels[j + 2]) /
            255;
          density[i] = 0.32 * (1 - light);
        }
      }

      const frame = ctx!.createImageData(w, h);
      const ink = dark && !photo ? 255 : 0;
      for (let i = 0; i < frame.data.length; i += 4) {
        frame.data[i] = frame.data[i + 1] = frame.data[i + 2] = ink;
      }
      const center = new Float32Array(w);
      function draw() {
        const time = motion.matches ? 0 : performance.now() / 5000;
        for (let x = 0; x < w; x++)
          center[x] = 0.16 + 0.12 * Math.sin((x / w) * 4 + time);
        for (let y = 0; y < h; y++) {
          const fade = Math.min(1, (1 - y / h) * 1.75);
          const row = (y % 8) * 8;
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            const distance = (y / h - center[x]) / 0.36;
            const tone = Math.max(0, 1 - distance * distance);
            const amount = density[i] + (photo ? 0.06 : 0.32) * tone * tone;
            frame.data[i * 4 + 3] = amount * fade > bayer[row + (x % 8)] ? 255 : 0;
          }
        }
        ctx!.putImageData(frame, 0, 0);
      }
      draw();
      if (!motion.matches && !document.hidden)
        timer = window.setInterval(draw, 160);
    }
    const resize = new ResizeObserver(render);
    resize.observe(canvas);
    motion.addEventListener("change", render);
    document.addEventListener("visibilitychange", render);
    if (photo) {
      image.onload = render;
      image.src = photo;
    }
    return () => {
      image.onload = null;
      resize.disconnect();
      window.clearInterval(timer);
      motion.removeEventListener("change", render);
      document.removeEventListener("visibilitychange", render);
    };
  }, [photo, dark]);

  return (
    <div className="backdrop" aria-hidden>
      <div className="drift">
        {photo && <img src={photo} alt="" />}
        <canvas ref={ref} data-photo={photo ? "yes" : "no"} />
      </div>
    </div>
  );
}
