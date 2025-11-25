// src/App.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function FloatingParticles() {
  return (
    <>
      <div className="spark spark-1" />
      <div className="spark spark-2" />
      <div className="spark spark-3" />
      <div className="spark spark-4" />
      <div className="spark spark-5" />
    </>
  );
}

export default function App() {
  const [stage, setStage] = useState(1); // 1 = intro, 2 = move up, 3 = buttons
  const [isShaking, setIsShaking] = useState(false);

  // katana sound (file in public/katana.mp3)
  const audioRef = useRef(new Audio("/katana.mp3"));

  const navigate = useNavigate();

  // --- ANIMATION STAGES ---
  useEffect(() => {
    const t1 = setTimeout(() => setStage(2), 1500); // after intro anim
    const t2 = setTimeout(() => setStage(3), 2100); // show buttons, grow logo

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // --- SOUND + RUMBLE ON LOGO CLICK ---
  const playSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.volume = 0.7;
    audio
      .play()
      .catch(() => {
        // autoplay / user-gesture issues – ignore
      });
  };

  const handleLogoClick = () => {
    playSound();
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 400); // stop rumble after 400ms
  };

  // Height logic
  const logoHeight = stage === 1 ? 420 : stage === 2 ? 280 : 340;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-zinc-900 to-black flex items-center justify-center relative overflow-hidden">
      {/* Ambient gradient glow corners */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 bg-red-500/20 blur-3xl rounded-full" />
      <div className="pointer-events-none absolute -bottom-40 -right-28 w-96 h-96 bg-sky-500/20 blur-3xl rounded-full" />

      <div className="relative flex flex-col items-center justify-center z-10">
        {/* SHADOW WAVE behind logo */}
        <div className="shadow-wave" />

        {/* PARTICLE SPARKS rising from bottom of logo */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <FloatingParticles />
        </div>

        {/* OG LOGO */}
        <img
          src="/og-logo.png"
          alt="OG Logo"
          style={{ height: `${logoHeight}px` }}
          onClick={handleLogoClick}
          className={`
            neon-pulse cursor-pointer
            ${stage === 1 ? "logo-intro" : ""}
            ${
              stage === 2
                ? "transition-all duration-700 transform -translate-y-28 scale-75"
                : ""
            }
            ${
              stage === 3
                ? "transition-all duration-700 transform -translate-y-28 scale-100"
                : ""
            }
            ${isShaking ? "animate-rumble" : ""}
          `}
        />

        {/* BUTTONS – appear when stage 3 */}
        {stage === 3 && (
          <div className="flex items-center gap-10 mt-10">
            {/* Buyer -> /buyer page */}
            <button
  className="btn-slide-left opacity-0 px-8 py-3 border border-red-500/70 text-red-300 rounded-xl
              bg-red-500/10 hover:bg-red-500 hover:text-black hover:shadow-[0_0_30px_rgba(248,113,113,0.9)]
              hover:-translate-y-0.5 transition-all duration-300 font-semibold tracking-wide"
  onClick={() => navigate("/login")}
>
  I’m a Buyer
</button>

<button
  className="btn-slide-right opacity-0 px-8 py-3 border border-red-500/70 bg-red-500 text-black rounded-xl
             hover:bg-transparent hover:text-red-300 hover:shadow-[0_0_30px_rgba(248,113,113,0.9)]
             hover:-translate-y-0.5 transition-all duration-300 font-semibold tracking-wide"
  onClick={() => navigate("/login?type=seller")}
>
  I’m a Seller
</button>

          </div>
        )}
      </div>
    </div>
  );
}
