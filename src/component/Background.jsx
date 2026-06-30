import { useEffect, useRef } from "react";

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    let time = 0;
    let raf;

    const SIZE = 60;
    const AMP = 10;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;

      // الخطوط الرأسية
      for (let x = 0, i = 0; x <= canvas.width + SIZE; x += SIZE, i++) {
        ctx.beginPath();

        for (let y = 0; y <= canvas.height; y += 8) {
          const offset =
            Math.sin(y * 0.015 + time + i * 0.4) * AMP;

          if (y === 0) {
            ctx.moveTo(x + offset, y);
          } else {
            ctx.lineTo(x + offset, y);
          }
        }

        ctx.stroke();
      }

      // الخطوط الأفقية
      for (let y = 0, i = 0; y <= canvas.height + SIZE; y += SIZE, i++) {
        ctx.beginPath();

        for (let x = 0; x <= canvas.width; x += 8) {
          const offset =
            Math.sin(x * 0.015 - time + i * 0.4) * AMP;

          if (x === 0) {
            ctx.moveTo(x, y + offset);
          } else {
            ctx.lineTo(x, y + offset);
          }
        }

        ctx.stroke();
      }

      time += 0.01; // سرعة الحركة
      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#060612]">
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Blue */}
      <div
        className="absolute w-[700px] h-[600px] -top-32 -left-32 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37,99,235,.35), transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Purple */}
      <div
        className="absolute w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(82.8% 0.189 84.429), transparent 40%)",
          filter: "blur(400px)",
        }}
      />

      {/* Cyan */}
      <div
        className="absolute w-[700px] h-[600px] -bottom-32 -right-32 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,.35), transparent 70%)",
          filter: "blur(60px)",
        }}
      />
    </div>
  );
}