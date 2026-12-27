import { useEffect, useRef } from "react";

// An 8×8 Bayer matrix distributes lit pixels from sparse dots to solid areas.
const thresholds = [
  0, 48, 12, 60, 3, 51, 15, 63, 32, 16, 44, 28, 35, 19, 47, 31, 8, 56, 4, 52,
  11, 59, 7, 55, 40, 24, 36, 20, 43, 27, 39, 23, 2, 50, 14, 62, 1, 49, 13, 61,
  34, 18, 46, 30, 33, 17, 45, 29, 10, 58, 6, 54, 9, 57, 5, 53, 42, 26, 38, 22,
  41, 25, 37, 21,
];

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
      const pixel = Math.max(1.5, canvas.clientWidth / 1050);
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
          density[i] = 0.06 + 0.46 * (1 - light);
        }
      } else {
        for (let x = 0; x < w; x++) {
          const ridge =
            0.21 +
            0.17 * Math.cos((x / w) * 5.4 + 0.6) +
            0.06 * Math.sin((x / w) * 10);
          for (let y = 0; y < h; y++) {
            const distance = (y / h - ridge) / 0.21;
            density[y * w + x] = 0.02 + 0.37 * Math.exp(-distance * distance);
          }
        }
      }

      const frame = ctx!.createImageData(w, h);
      const ink = dark && !photo ? 255 : 0;
      for (let i = 0; i < frame.data.length; i += 4) {
        frame.data[i] = frame.data[i + 1] = frame.data[i + 2] = ink;
      }
      const drift = new Float32Array(w);
      function draw() {
        const time = motion.matches ? 0 : performance.now() / 4500;
        for (let x = 0; x < w; x++)
          drift[x] = 0.028 * Math.sin((x / w) * 7 + time);
        for (let y = 0; y < h; y++) {
          const fade = Math.min(1, (1 - y / h) * 1.75);
          const wave = 0.024 * Math.sin((y / h) * 9 - time);
          for (let x = 0; x < w; x++) {
            const i = y * w + x;
            const tone = (density[i] + drift[x] + wave) * fade;
            frame.data[i * 4 + 3] =
              tone * 64 > thresholds[(y % 8) * 8 + (x % 8)] + 0.5 ? 255 : 0;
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
