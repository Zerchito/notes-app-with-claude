"use client";

const letters = "Hello World!".split("");

const colors = [
  "#FF6B6B",
  "#FF8E53",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#C77DFF",
  "#FF6B6B",
  "#FF8E53",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#C77DFF",
];

const floaters = [
  { emoji: "⭐", top: "10%", left: "5%", delay: "0s", duration: "3s" },
  { emoji: "🌈", top: "15%", left: "85%", delay: "0.5s", duration: "4s" },
  { emoji: "🎈", top: "70%", left: "8%", delay: "1s", duration: "3.5s" },
  { emoji: "🦄", top: "75%", left: "88%", delay: "1.5s", duration: "4s" },
  { emoji: "🍭", top: "20%", left: "50%", delay: "0.8s", duration: "3.2s" },
  { emoji: "🌟", top: "85%", left: "45%", delay: "0.3s", duration: "2.8s" },
  { emoji: "🎠", top: "50%", left: "92%", delay: "1.2s", duration: "3.8s" },
  { emoji: "🐥", top: "55%", left: "3%", delay: "0.6s", duration: "3.3s" },
  { emoji: "🍬", top: "40%", left: "75%", delay: "2s", duration: "4.2s" },
  { emoji: "🌸", top: "35%", left: "18%", delay: "1.8s", duration: "3.6s" },
];

export default function Home() {
  return (
    <div className="hello-bg">
      {floaters.map((f, i) => (
        <span
          key={i}
          className="floater"
          style={{
            top: f.top,
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
            fontSize: "2.5rem",
          }}
        >
          {f.emoji}
        </span>
      ))}

      <div className="letters-container">
        {letters.map((char, i) => (
          <span
            key={i}
            className="letter"
            style={{
              color: colors[i % colors.length],
              animationDelay: `${i * 0.08}s`,
            }}
          >
            {char === " " ? " " : char}
          </span>
        ))}
      </div>

      <p className="subtitle">Welcome, little friend! 🎉</p>
    </div>
  );
}
