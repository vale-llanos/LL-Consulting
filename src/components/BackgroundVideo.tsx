import { useEffect, useRef, useState } from 'react';

const HERO_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_105406_16f4600d-7a92-4292-b96e-b19156c7830a.mp4';

/**
 * Looping background video. A still image shows until the video really plays,
 * so slow connections and blocked autoplay never show a paused player.
 */
export function BackgroundVideo({ className }: { className: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  // Phones get a much smaller file.
  const [src] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches
      ? '/hero-mobile.mp4'
      : HERO_VIDEO_URL,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true; // Phones only autoplay muted videos.

    const play = () => {
      video.play().catch(() => {
        // Autoplay blocked: the next touch tries again.
      });
    };
    play();
    window.addEventListener('touchend', play);
    window.addEventListener('click', play);
    return () => {
      window.removeEventListener('touchend', play);
      window.removeEventListener('click', play);
    };
  }, []);

  return (
    <>
      <img
        src="/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        className={`${className} w-full h-full object-cover pointer-events-none`}
      />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onPlaying={() => setPlaying(true)}
        className={`${className} w-full h-full object-cover pointer-events-none transition-opacity duration-500 ${
          playing ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </>
  );
}
