import { useEffect, useRef } from "react";

export default function Dither({
  photo,
  dark,
}: {
  photo: string;
  dark: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function syncPlayback() {
      if (motion.matches || document.hidden) {
        video.pause();
      } else {
        // Keep the poster when the browser blocks background playback.
        void video.play().catch(() => {});
      }
    }
    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden>
      {photo && (
        <div className="drift">
          <img src={photo} alt="" />
        </div>
      )}
      <video
        ref={ref}
        src="/dither.mp4"
        poster="/dither.webp"
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        data-dark={dark}
      />
    </div>
  );
}
