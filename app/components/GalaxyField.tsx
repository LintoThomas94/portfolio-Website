"use client";

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const STARS = Array.from({ length: 140 }, (_, i) => {
  const r = seeded(i + 1);
  const r2 = seeded(i + 99);
  const r3 = seeded(i + 44);
  const layer = i % 3; // 0 tiny, 1 mid, 2 bright
  const size = layer === 2 ? 2.2 + r * 1.4 : layer === 1 ? 1.2 + r * 0.8 : 0.7 + r * 0.5;
  return {
    id: i,
    left: `${r * 100}%`,
    top: `${r2 * 100}%`,
    size,
    delay: `${r3 * 4.5}s`,
    duration: `${1.8 + r * 2.8}s`,
    layer,
    color:
      layer === 2
        ? r > 0.66
          ? "rgba(255,220,160,1)"
          : r > 0.33
            ? "rgba(255,180,180,1)"
            : "rgba(255,255,255,1)"
        : "rgba(255,255,255,1)",
  };
});

const SHOOTING = [
  { id: 0, top: "8%", left: "5%", delay: "0.2s", duration: "2.8s", wait: "5.2s", angle: -32, hue: "white" },
  { id: 1, top: "22%", left: "28%", delay: "1.8s", duration: "2.4s", wait: "6s", angle: -28, hue: "gold" },
  { id: 2, top: "14%", left: "55%", delay: "3.5s", duration: "2.6s", wait: "5.6s", angle: -35, hue: "red" },
  { id: 3, top: "36%", left: "12%", delay: "5.2s", duration: "2.5s", wait: "6.4s", angle: -30, hue: "white" },
  { id: 4, top: "6%", left: "72%", delay: "0.9s", duration: "2.2s", wait: "7s", angle: -26, hue: "gold" },
  { id: 5, top: "48%", left: "40%", delay: "4.1s", duration: "2.7s", wait: "5.8s", angle: -34, hue: "red" },
  { id: 6, top: "18%", left: "85%", delay: "2.7s", duration: "2.3s", wait: "6.2s", angle: -29, hue: "white" },
];

export default function GalaxyField() {
  return (
    <div
      className="galaxy-field pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="galaxy-nebula absolute inset-0" />
      <div className="galaxy-dust absolute inset-0" />

      {STARS.map((star) => (
        <span
          key={star.id}
          className={`galaxy-star absolute rounded-full ${
            star.layer === 2
              ? "galaxy-star--bright"
              : star.layer === 1
                ? "galaxy-star--mid"
                : "galaxy-star--tiny"
          }`}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            background: star.color,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}

      {SHOOTING.map((s) => (
        <span
          key={s.id}
          className={`galaxy-shoot absolute galaxy-shoot--${s.hue}`}
          style={{
            top: s.top,
            left: s.left,
            ["--shoot-angle" as string]: `${s.angle}deg`,
            animationDelay: s.delay,
            animationDuration: `calc(${s.duration} + ${s.wait})`,
          }}
        />
      ))}
    </div>
  );
}
