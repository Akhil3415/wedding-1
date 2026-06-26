import { useEffect, useRef, useState } from "react";
import song from "../../assets/song.mp3";

// Floating play/pause music button. Music file lives at /audio/wedding-music.mp3
// (replace public/audio/wedding-music.mp3 with your preferred instrumental).
export function MusicButton({ autoplayOn }: { autoplayOn: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!autoplayOn || !audioRef.current) return;
    audioRef.current.volume = 0.35;
    audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, [autoplayOn]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.volume = 0.35;
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };


  

  return (
    <>
      

<audio
  ref={audioRef}
  src={song}
  loop
  preload="auto"
      />


      
      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-6 left-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full
                   bg-[image:var(--gradient-gold)] text-maroon-deep shadow-[var(--glow-gold)]
                   flex items-center justify-center animate-pulse-glow
                   hover:scale-110 transition"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        )}
        {playing && (
          <span className="absolute inset-0 rounded-full border border-gold/60 animate-ping" />
        )}
      </button>
    </>
  );
}
