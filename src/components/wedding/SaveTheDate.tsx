import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Divider } from "./Divider";

// Interactive scratch card. Drag/scratch to reveal the wedding date.
export function SaveTheDate() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const drawing = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas;
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#d4a64a");
    grad.addColorStop(0.5, "#f1d27a");
    grad.addColorStop(1, "#8a5a1b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    // Text hint
    ctx.fillStyle = "rgba(58,13,18,0.85)";
    ctx.font = "600 18px 'Cinzel', serif";
    ctx.textAlign = "center";
    ctx.fillText("✦  SCRATCH TO REVEAL  ✦", width / 2, height / 2 - 4);
    ctx.font = "italic 14px 'Cormorant Garamond', serif";
    ctx.fillText("Our Sacred Day", width / 2, height / 2 + 22);
  }, []);

  const checkReveal = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    for (let i = 3; i < data.length; i += 80) {
      if (data[i] === 0) cleared++;
    }
    if (cleared / (data.length / 80) > 0.55) setRevealed(true);
  };

  const pos = (e: PointerEvent | React.PointerEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratch = (e: React.PointerEvent) => {
    if (!drawing.current || revealed) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const { x, y } = pos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <section id="save-the-date" className="relative py-20 sm:py-28 px-4 bg-[image:linear-gradient(180deg,#f8f1e3_0%,#fbf5e6_100%)]">
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-script text-3xl sm:text-4xl text-gold-gradient">Save The Date</p>
        <h2 className="font-display text-3xl sm:text-5xl text-maroon mt-2">Mark Your Calendar</h2>
        <Divider />

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto mt-10 w-[min(420px,92vw)] aspect-[3/2] rounded-2xl gold-border shadow-[var(--shadow-royal)] overflow-hidden"
        >
          {/* The reveal underneath */}
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[image:linear-gradient(140deg,#fffaf0,#f1d27a_140%)]">
            <p className="font-script text-2xl text-maroon">Saturday</p>
            <p className="font-display text-5xl sm:text-6xl text-gold-gradient mt-1 tracking-wider">
              14 . 02
            </p>
            <p className="font-display text-xl text-maroon mt-1">2027</p>
            <p className="font-serif italic text-muted-foreground mt-2 text-sm">Valentine's Day</p>
          </div>

          {/* Scratch layer */}
          <canvas
            ref={canvasRef}
            width={600}
            height={400}
            className={`absolute inset-0 w-full h-full cursor-grab touch-none transition-opacity duration-700 ${
              revealed ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
            onPointerDown={(e) => {
              drawing.current = true;
              (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
              scratch(e);
            }}
            onPointerMove={scratch}
            onPointerUp={() => {
              drawing.current = false;
              checkReveal();
            }}
            onPointerCancel={() => (drawing.current = false)}
          />
        </motion.div>

        <p className="mt-6 text-sm text-muted-foreground italic">
          {revealed ? "We can't wait to celebrate with you ✦" : "Tip: drag your finger or mouse across the card"}
        </p>
      </div>
    </section>
  );
}
