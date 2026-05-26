import { useEffect, useState } from "react";

const SheepSVG = () => (
  <svg
    viewBox="0 0 320 340"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    {/* Shadow */}
    <ellipse cx="160" cy="318" rx="72" ry="12" fill="#b8d4e8" opacity="0.5" />

    {/* Body fluffy clouds */}
    <ellipse cx="160" cy="220" rx="80" ry="62" fill="#f0f8ff" />
    <circle cx="100" cy="210" r="38" fill="#f0f8ff" />
    <circle cx="220" cy="210" r="38" fill="#f0f8ff" />
    <circle cx="130" cy="185" r="34" fill="#f5faff" />
    <circle cx="190" cy="185" r="34" fill="#f5faff" />
    <circle cx="160" cy="175" r="36" fill="#f8fcff" />
    <circle cx="115" cy="225" r="30" fill="#edf5ff" />
    <circle cx="205" cy="225" r="30" fill="#edf5ff" />
    <circle cx="160" cy="240" r="32" fill="#edf5ff" />

    {/* Fluffy highlights */}
    <circle cx="130" cy="185" r="10" fill="white" opacity="0.6" />
    <circle cx="190" cy="185" r="10" fill="white" opacity="0.6" />
    <circle cx="160" cy="175" r="12" fill="white" opacity="0.5" />

    {/* Neck */}
    <rect x="142" y="252" width="36" height="22" rx="8" fill="#f5d5b8" />

    {/* Head */}
    <ellipse cx="160" cy="152" rx="44" ry="40" fill="#f5d5b8" />

    {/* Ears */}
    <ellipse cx="118" cy="158" rx="14" ry="20" fill="#f5d5b8" transform="rotate(-15 118 158)" />
    <ellipse cx="202" cy="158" rx="14" ry="20" fill="#f5d5b8" transform="rotate(15 202 158)" />
    <ellipse cx="119" cy="160" rx="8" ry="13" fill="#f0b8a0" transform="rotate(-15 119 160)" />
    <ellipse cx="201" cy="160" rx="8" ry="13" fill="#f0b8a0" transform="rotate(15 201 160)" />

    {/* Fluffy head wool */}
    <circle cx="140" cy="122" r="20" fill="#f0f8ff" />
    <circle cx="160" cy="116" r="22" fill="#f0f8ff" />
    <circle cx="180" cy="122" r="20" fill="#f0f8ff" />
    <circle cx="150" cy="118" r="16" fill="white" opacity="0.7" />
    <circle cx="170" cy="118" r="16" fill="white" opacity="0.7" />

    {/* Decorated tiny cap */}
    <ellipse cx="160" cy="115" rx="32" ry="8" fill="#1e3a5f" />
    <rect x="128" y="85" width="64" height="30" rx="4" fill="url(#capGradient)" />
    <ellipse cx="160" cy="85" rx="32" ry="6" fill="#2c5282" />

    {/* Cap decorations - golden pattern */}
    <line x1="135" y1="95" x2="135" y2="108" stroke="#ffd700" strokeWidth="1.5" />
    <line x1="145" y1="95" x2="145" y2="108" stroke="#ffd700" strokeWidth="1.5" />
    <line x1="155" y1="95" x2="155" y2="108" stroke="#ffd700" strokeWidth="1.5" />
    <line x1="165" y1="95" x2="165" y2="108" stroke="#ffd700" strokeWidth="1.5" />
    <line x1="175" y1="95" x2="175" y2="108" stroke="#ffd700" strokeWidth="1.5" />
    <line x1="185" y1="95" x2="185" y2="108" stroke="#ffd700" strokeWidth="1.5" />

    {/* Cap band with stars */}
    <rect x="128" y="108" width="64" height="8" rx="2" fill="#ffd700" />
    <circle cx="140" cy="112" r="3" fill="#1e3a5f" />
    <circle cx="160" cy="112" r="3" fill="#1e3a5f" />
    <circle cx="180" cy="112" r="3" fill="#1e3a5f" />

    {/* Tiny star on top */}
    <polygon points="160,78 162,83 168,83 163,87 165,92 160,89 155,92 157,87 152,83 158,83" fill="#ffd700" />

    {/* Eyes */}
    <ellipse cx="146" cy="152" rx="9" ry="10" fill="white" />
    <ellipse cx="174" cy="152" rx="9" ry="10" fill="white" />
    <circle cx="148" cy="153" r="5.5" fill="#2d3748" />
    <circle cx="176" cy="153" r="5.5" fill="#2d3748" />
    <circle cx="150" cy="151" r="2" fill="white" />
    <circle cx="178" cy="151" r="2" fill="white" />

    {/* Rosy cheeks */}
    <ellipse cx="132" cy="163" rx="10" ry="7" fill="#ffb3b3" opacity="0.6" />
    <ellipse cx="188" cy="163" rx="10" ry="7" fill="#ffb3b3" opacity="0.6" />

    {/* Nose */}
    <ellipse cx="160" cy="170" rx="12" ry="9" fill="#f0b8a0" />
    <ellipse cx="155" cy="171" rx="4" ry="3" fill="#c87070" />
    <ellipse cx="165" cy="171" rx="4" ry="3" fill="#c87070" />

    {/* Smile */}
    <path d="M 148 178 Q 160 188 172 178" stroke="#c87070" strokeWidth="2.5" fill="none" strokeLinecap="round" />

    {/* Legs */}
    <rect x="122" y="270" width="22" height="44" rx="10" fill="#f5d5b8" />
    <rect x="176" y="270" width="22" height="44" rx="10" fill="#f5d5b8" />
    <rect x="122" y="300" width="22" height="16" rx="8" fill="#8b7355" />
    <rect x="176" y="300" width="22" height="16" rx="8" fill="#8b7355" />

    {/* Gradient definitions */}
    <defs>
      <linearGradient id="capGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2c5282" />
        <stop offset="50%" stopColor="#3182ce" />
        <stop offset="100%" stopColor="#4299e1" />
      </linearGradient>
    </defs>
  </svg>
);

const Star = ({ size, filled = false, className }: { size: number; filled?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} className={className} xmlns="http://www.w3.org/2000/svg">
    <polygon
      points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
      fill={filled ? "#ffd700" : "none"}
      stroke={filled ? "#e6b800" : "#ffd700"}
      strokeWidth="1.5"
    />
  </svg>
);

const CrescentMoon = ({ size, className }: { size: number; className?: string }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M 18 4 A 14 14 0 1 0 18 28 A 10 10 0 1 1 18 4"
      fill="#f4a620"
    />
  </svg>
);

const GeometricStar = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} xmlns="http://www.w3.org/2000/svg">
    <polygon points="20,0 24,15 40,15 27,24 31,40 20,31 9,40 13,24 0,15 16,15" fill="#ffd700" opacity="0.15" />
  </svg>
);

const GeometricMoon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M 24 8 A 16 16 0 1 0 24 32 A 12 12 0 1 1 24 8"
      fill="#4a8eb8"
      opacity="0.15"
    />
  </svg>
);

export default function App() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t1);
  }, []);

  return (
    <div
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-4 py-16"
      style={{ background: "linear-gradient(170deg, #fffbf5 0%, #fef8ec 25%, #f9f1e3 50%, #f5ecdb 100%)" }}
    >
      {/* Minimalist geometric decorations */}
      {[
        { top: "8%", left: "5%", rotation: 15 },
        { top: "12%", left: "15%", rotation: -10 },
        { top: "6%", right: "8%", rotation: 25 },
        { top: "10%", right: "18%", rotation: -5 },
        { top: "15%", left: "8%", type: "moon" },
        { top: "8%", right: "12%", type: "moon", rotation: 30 },
      ].map((item, i) => (
        <div
          key={i}
          className="absolute opacity-70"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            transform: `rotate(${item.rotation || 0}deg)`,
          }}
        >
          {item.type === "moon"
            ? <GeometricMoon className="w-10 h-10" />
            : <GeometricStar className="w-10 h-10" />
          }
        </div>
      ))}

      {/* Bottom corners decorations */}
      <div className="absolute bottom-8 left-8 opacity-60 animate-pulse" style={{ animationDuration: "3s" }}>
        <CrescentMoon size={24} />
      </div>
      <div className="absolute bottom-10 left-14 opacity-50 animate-pulse" style={{ animationDuration: "3.5s" }}>
        <Star size={16} filled />
      </div>
      <div className="absolute bottom-8 right-8 opacity-60 animate-pulse" style={{ animationDuration: "3.2s" }}>
        <CrescentMoon size={24} />
      </div>
      <div className="absolute bottom-10 right-14 opacity-50 animate-pulse" style={{ animationDuration: "2.8s" }}>
        <Star size={16} filled />
      </div>

      {/* Main card content */}
      <div
        className="relative z-10 max-w-lg w-full text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        {/* Top decorative line */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px flex-1 max-w-24" style={{ background: "linear-gradient(to right, transparent, #4a8eb8)" }} />
          <CrescentMoon size={32} className="text-blue-900" />
          <div className="flex gap-2">
            <Star size={20} filled />
            <Star size={24} filled />
            <Star size={20} filled />
          </div>
          <CrescentMoon size={32} className="text-blue-900" />
          <div className="h-px flex-1 max-w-24" style={{ background: "linear-gradient(to left, transparent, #4a8eb8)" }} />
        </div>

        {/* Arabic text above sheep - Main Title */}
        <div
          className="mb-6"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "scale(1)" : "scale(0.95)",
            transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
          }}
        >
          <h1
            className="font-bold leading-tight mb-2"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4rem)",
              background: "linear-gradient(135deg, #1e3a5f 0%, #2c5282 40%, #ffd700 80%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontFamily: "'Amiri', 'Traditional Arabic', serif",
              letterSpacing: "0.02em",
            }}
          >
            عيد أضحى مبارك!
          </h1>

          <p
            className="text-lg font-medium"
            style={{
              color: "#ffd700",
              fontFamily: "'Amiri', serif",
            }}
          >
            Eid Al-Adha Mubarak!
          </p>
        </div>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="h-0.5 w-12 rounded-full" style={{ backgroundColor: "#4a8eb8", opacity: 0.4 }} />
          <Star size={16} filled className="animate-pulse" />
          <div className="h-0.5 w-12 rounded-full" style={{ backgroundColor: "#ffd700", opacity: 0.4 }} />
        </div>

        {/* Sheep illustration */}
        <div
          className="mx-auto mb-6 animate-float-gentle"
          style={{ width: 200, height: 220 }}
        >
          <SheepSVG />
        </div>

        {/* Main Arabic blessing text */}
        <div
          className="rounded-2xl px-6 py-5 mx-2 mb-6 shadow-lg"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.8s ease 0.6s, transform 0.8s ease 0.6s",
            background: "rgba(255, 255, 255, 0.85)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(74, 142, 184, 0.2)",
            boxShadow: "0 8px 32px rgba(74, 142, 184, 0.12), 0 2px 8px rgba(212, 175, 55, 0.08)",
          }}
        >
          <p
            className="leading-loose mb-4"
            style={{
              fontSize: "clamp(1.1rem, 3vw, 1.35rem)",
              color: "#1e3a5f",
              fontFamily: "'Amiri', 'Traditional Arabic', serif",
              lineHeight: "2",
              direction: "rtl",
            }}
          >
            يارب العيد يدخل عليك فرحة وراحة بال، ويملى بيتك حب وسعادة، وتكون أيامك كلها خير ورزق وراحة.
          </p>
          <p
            className="leading-relaxed"
            style={{
              fontSize: "clamp(1rem, 2.8vw, 1.2rem)",
              color: "#4a8eb8",
              fontFamily: "'Amiri', serif",
              lineHeight: "1.8",
              direction: "rtl",
            }}
          >
            عيد سعيد عليك وعلى كل حبايبك ✨
          </p>
        </div>

        {/* Decorative element before signature */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to right, transparent, #ffd700)" }} />
          <Star size={14} className="opacity-60" />
          <CrescentMoon size={20} className="opacity-60" />
          <Star size={14} className="opacity-60" />
          <div className="h-px flex-1 max-w-16" style={{ background: "linear-gradient(to left, transparent, #ffd700)" }} />
        </div>

        {/* Signature */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(10px)",
            transition: "opacity 0.8s ease 1s, transform 0.8s ease 1s",
          }}
        >
          <p
            className="text-lg italic"
            style={{
              fontFamily: "'Amiri', 'Times New Roman', serif",
              color: "#5a8faf",
              letterSpacing: "0.05em",
            }}
          >
            مصطفى زين
          </p>
        </div>

        {/* Bottom decorations */}
        <div className="flex items-center justify-center gap-4 mt-6 opacity-60">
          {["#ffd700", "#4a8eb8", "#ffd700"].map((color, i) => (
            <div
              key={i}
              className="animate-pulse"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                backgroundColor: color,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-gentle {
          animation: float-gentle 3s ease-in-out infinite;
        }

        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap');
      `}</style>
    </div>
  );
}
