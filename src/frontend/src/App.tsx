import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ── Floating element config ──────────────────────────────
interface FloatingEl {
  id: number;
  type: "petal" | "heart" | "rose";
  x: number;
  duration: number;
  delay: number;
  size: number;
  dir: "right" | "left";
  color: string;
}

function generateElements(count: number): FloatingEl[] {
  const colors = [
    "oklch(0.72 0.14 20 / 0.7)",
    "oklch(0.58 0.18 12 / 0.6)",
    "oklch(0.85 0.09 15 / 0.8)",
    "oklch(0.42 0.16 10 / 0.55)",
    "oklch(0.78 0.12 345 / 0.65)",
  ];
  const types: FloatingEl["type"][] = [
    "petal",
    "petal",
    "petal",
    "heart",
    "rose",
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    type: types[i % 5],
    x: (i * 3.7 + Math.sin(i) * 15 + 50) % 100,
    duration: 7 + (i % 7) + 1.5,
    delay: (i * 0.43) % 14,
    size: 14 + (i % 5) * 5,
    dir: i % 2 === 0 ? "right" : "left",
    color: colors[i % 5],
  }));
}

// ── SVG shapes ───────────────────────────────────────────
function PetalSVG({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size * 1.4}
      viewBox="0 0 30 42"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M15 42 C15 42 2 28 2 16 C2 8 8 2 15 2 C22 2 28 8 28 16 C28 28 15 42 15 42Z"
        fill={color}
        opacity="0.85"
      />
    </svg>
  );
}

function HeartSVG({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"
        fill={color}
      />
    </svg>
  );
}

function RoseSVG({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="5" fill={color} opacity="0.9" />
      <path d="M20 5 Q25 15 20 15 Q15 15 20 5Z" fill={color} opacity="0.75" />
      <path d="M35 20 Q25 25 25 20 Q25 15 35 20Z" fill={color} opacity="0.75" />
      <path d="M20 35 Q15 25 20 25 Q25 25 20 35Z" fill={color} opacity="0.75" />
      <path d="M5 20 Q15 15 15 20 Q15 25 5 20Z" fill={color} opacity="0.75" />
      <path d="M28 8 Q28 18 23 18 Q18 13 28 8Z" fill={color} opacity="0.6" />
      <path d="M32 32 Q22 28 22 23 Q27 18 32 32Z" fill={color} opacity="0.6" />
      <path d="M8 32 Q12 22 17 22 Q22 27 8 32Z" fill={color} opacity="0.6" />
      <path d="M8 8 Q18 12 18 17 Q13 22 8 8Z" fill={color} opacity="0.6" />
    </svg>
  );
}

function FloatingElement({ el }: { el: FloatingEl }) {
  const animClass =
    el.dir === "right" ? "animate-float-petal" : "animate-float-petal-left";
  const typeClass = el.type === "heart" ? "animate-float-heart" : animClass;

  return (
    <div
      aria-hidden="true"
      className={`absolute pointer-events-none select-none ${typeClass}`}
      style={{
        left: `${el.x}%`,
        top: "-60px",
        ["--duration" as string]: `${el.duration}s`,
        ["--delay" as string]: `${el.delay}s`,
      }}
    >
      {el.type === "petal" && <PetalSVG color={el.color} size={el.size} />}
      {el.type === "heart" && <HeartSVG color={el.color} size={el.size} />}
      {el.type === "rose" && <RoseSVG color={el.color} size={el.size} />}
    </div>
  );
}

// ── Sparkle dot ──────────────────────────────────────────
function Sparkle({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <div
      aria-hidden="true"
      className="absolute w-1.5 h-1.5 rounded-full pointer-events-none animate-sparkle"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        background: "oklch(var(--rose))",
        ["--duration" as string]: `${2.5 + (delay % 2)}s`,
        ["--delay" as string]: `${delay}s`,
      }}
    />
  );
}

// ── Message cards ────────────────────────────────────────
const messages = [
  {
    icon: "🌹",
    title: "You Are My World",
    body: "Every morning you make the world brighter just by being in it. Your smile is my favourite sight, your laughter my favourite sound.",
  },
  {
    icon: "✨",
    title: "Strength & Grace",
    body: "You carry so much with such quiet grace. Today and every day, I celebrate the remarkable woman you are — fierce, tender, and endlessly inspiring.",
  },
  {
    icon: "💌",
    title: "My Endless Love",
    body: "Loving you is the easiest thing I have ever done. You deserve flowers, the stars, and every beautiful thing this world holds.",
  },
];

const sparklePositions = [
  { x: 8, y: 18, delay: 0 },
  { x: 22, y: 42, delay: 0.6 },
  { x: 72, y: 12, delay: 1.1 },
  { x: 87, y: 58, delay: 0.35 },
  { x: 48, y: 78, delay: 0.85 },
  { x: 33, y: 68, delay: 1.6 },
  { x: 63, y: 32, delay: 0.75 },
  { x: 14, y: 72, delay: 1.25 },
  { x: 91, y: 28, delay: 0.25 },
  { x: 55, y: 88, delay: 1.9 },
  { x: 5, y: 50, delay: 0.5 },
  { x: 80, y: 82, delay: 1.4 },
];

// ── Main App ─────────────────────────────────────────────
export default function App() {
  const [elements] = useState<FloatingEl[]>(() => generateElements(28));
  const [mounted, setMounted] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    document.title = "To My Beautiful Girl 💕";
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-x-hidden font-body"
      style={{ background: "oklch(0.97 0.012 45)" }}
    >
      {/* ── Mesh radial background ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, oklch(0.88 0.055 15 / 0.45) 0%, transparent 65%),
            radial-gradient(ellipse 60% 50% at 85% 80%, oklch(0.82 0.08 12 / 0.35) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 50% 50%, oklch(0.93 0.03 20 / 0.2) 0%, transparent 70%),
            oklch(0.97 0.012 45)
          `,
        }}
      />

      {/* ── Sparkle layer ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
      >
        {sparklePositions.map((s) => (
          <Sparkle key={`${s.x}-${s.y}`} x={s.x} y={s.y} delay={s.delay} />
        ))}
      </div>

      {/* ── Floating petals layer ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
      >
        {mounted &&
          elements.map((el) => <FloatingElement key={el.id} el={el} />)}
      </div>

      {/* ── Content ── */}
      <main className="relative z-20">
        {/* ── HERO ── */}
        <section
          className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 sm:py-20 text-center"
          data-ocid="hero.section"
        >
          {/* Women's Day badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-10 inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium tracking-widest uppercase"
            style={{
              background: "oklch(0.42 0.16 10 / 0.08)",
              border: "1px solid oklch(0.42 0.16 10 / 0.22)",
              color: "oklch(0.42 0.16 10)",
            }}
          >
            <span>March 8</span>
            <span>·</span>
            <span>Happy Women&apos;s Day</span>
          </motion.div>

          {/* Hero layout: text + image */}
          <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Left: Heading */}
            <div className="flex-1 text-center lg:text-left space-y-7 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.45,
                  duration: 1,
                  type: "spring",
                  stiffness: 70,
                }}
              >
                <h1
                  className="font-display leading-none tracking-tight"
                  data-ocid="hero.heading"
                >
                  <span
                    className="block text-3xl sm:text-4xl lg:text-5xl font-light mb-2 tracking-wider uppercase"
                    style={{
                      color: "oklch(0.55 0.10 15)",
                      letterSpacing: "0.12em",
                    }}
                  >
                    Happy Women&apos;s Day
                  </span>
                  <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-shimmer leading-tight mt-1">
                    To My
                  </span>
                  <span
                    className="block text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-semibold leading-tight"
                    style={{ color: "oklch(0.42 0.16 10)" }}
                  >
                    Beautiful
                  </span>
                  <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold leading-tight text-shimmer">
                    Girl
                  </span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.9 }}
                className="text-xl sm:text-2xl lg:text-2xl leading-relaxed max-w-md mx-auto lg:mx-0"
                style={{ color: "oklch(0.38 0.08 15)" }}
              >
                Sending all my love and appreciation on this special day.{" "}
                <em>You mean the world to me.</em>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.15, duration: 0.9 }}
                className="flex items-center gap-3 justify-center lg:justify-start"
              >
                <span className="animate-pulse-heart text-2xl">💕</span>
                <span
                  className="text-lg font-medium tracking-wide"
                  style={{ color: "oklch(0.58 0.18 12)" }}
                >
                  With all my love, always
                </span>
                <span
                  className="animate-pulse-heart text-2xl"
                  style={{ animationDelay: "0.9s" }}
                >
                  💕
                </span>
              </motion.div>
            </div>

            {/* Right: Image */}
            <motion.div
              className="flex-shrink-0 order-1 lg:order-2"
              initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                delay: 0.4,
                duration: 1.2,
                type: "spring",
                stiffness: 70,
              }}
            >
              <div className="relative">
                {/* Glow ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-6 rounded-full opacity-40"
                  style={{
                    background: "oklch(0.72 0.14 20 / 0.22)",
                    filter: "blur(24px)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full border-2"
                  style={{ borderColor: "oklch(0.72 0.14 20 / 0.3)" }}
                />

                {/* Image circle */}
                <div
                  className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-88 lg:h-88 rounded-full overflow-hidden"
                  style={{
                    width: "clamp(15rem, 25vw, 22rem)",
                    height: "clamp(15rem, 25vw, 22rem)",
                    border: "4px solid oklch(0.72 0.14 20 / 0.45)",
                    boxShadow: `
                      0 0 0 8px oklch(0.92 0.04 20 / 0.45),
                      0 20px 60px oklch(0.42 0.16 10 / 0.22),
                      inset 0 0 40px oklch(0.88 0.055 15 / 0.25)
                    `,
                  }}
                >
                  <img
                    src="/assets/generated/womens-day-hero.dim_800x800.jpg"
                    alt="Beautiful rose bouquet for Women's Day"
                    className="w-full h-full object-cover animate-sway"
                    style={{ transformOrigin: "bottom center" }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 30%, oklch(0.95 0.04 15 / 0.12) 0%, transparent 60%)",
                    }}
                  />
                </div>

                {/* Orbital emoji accents */}
                {(
                  [
                    { angle: 40, emoji: "🌸", delay: 0 },
                    { angle: 130, emoji: "💗", delay: 0.5 },
                    { angle: 220, emoji: "🌺", delay: 1 },
                    { angle: 310, emoji: "✨", delay: 1.5 },
                  ] as const
                ).map(({ angle, emoji, delay }) => {
                  const rad = (angle * Math.PI) / 180;
                  const r = 54;
                  return (
                    <div
                      key={angle}
                      aria-hidden="true"
                      className="absolute animate-pulse-heart text-xl"
                      style={{
                        left: `calc(50% + ${Math.cos(rad) * r}%)`,
                        top: `calc(50% + ${Math.sin(rad) * r}%)`,
                        transform: "translate(-50%, -50%)",
                        animationDelay: `${delay}s`,
                      }}
                    >
                      {emoji}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Scroll cue */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2, duration: 1 }}
            aria-hidden="true"
          >
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "oklch(0.58 0.12 15)" }}
            >
              keep reading
            </span>
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Number.POSITIVE_INFINITY }}
              style={{ color: "oklch(0.72 0.14 20)" }}
              className="text-lg"
            >
              ↓
            </motion.div>
          </motion.div>
        </section>

        {/* ── Message cards section ── */}
        <section
          className="relative py-20 px-4"
          style={{
            background: `linear-gradient(180deg,
              oklch(0.97 0.012 45) 0%,
              oklch(0.94 0.025 18) 25%,
              oklch(0.94 0.025 18) 75%,
              oklch(0.97 0.012 45) 100%
            )`,
          }}
          data-ocid="messages.section"
        >
          <div className="max-w-4xl mx-auto">
            {/* Section header */}
            <motion.div
              className="text-center mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center gap-4 mb-5">
                <div
                  className="h-px flex-1 max-w-24"
                  style={{ background: "oklch(0.72 0.14 20 / 0.4)" }}
                />
                <span className="text-2xl">💌</span>
                <div
                  className="h-px flex-1 max-w-24"
                  style={{ background: "oklch(0.72 0.14 20 / 0.4)" }}
                />
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-light mb-3"
                style={{ color: "oklch(0.32 0.12 12)" }}
              >
                Words From My Heart
              </h2>
              <p className="text-lg" style={{ color: "oklch(0.52 0.08 15)" }}>
                For you, my love — on this very special day
              </p>
            </motion.div>

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {messages.map((msg, i) => (
                <motion.article
                  key={msg.title}
                  data-ocid={`message.card.${i + 1}`}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.7 }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  onClick={() => setActiveCard(activeCard === i ? null : i)}
                  className="relative cursor-pointer group rounded-3xl p-7 overflow-hidden"
                  style={{
                    background: "oklch(0.99 0.008 40)",
                    border: "1px solid oklch(0.88 0.035 18)",
                    boxShadow:
                      activeCard === i
                        ? "0 12px 40px oklch(0.42 0.16 10 / 0.2), 0 0 0 2px oklch(0.72 0.14 20 / 0.5)"
                        : "0 4px 20px oklch(0.42 0.16 10 / 0.08)",
                    transition: "box-shadow 0.3s ease",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none rounded-3xl"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 0%, oklch(0.92 0.05 15 / 0.4) 0%, transparent 60%)",
                      transition: "opacity 0.5s ease",
                    }}
                  />
                  <div className="relative z-10">
                    <div
                      className="text-4xl mb-4 animate-pulse-heart"
                      style={{ animationDelay: `${i * 0.6}s` }}
                    >
                      {msg.icon}
                    </div>
                    <h3
                      className="font-display text-xl font-semibold mb-3"
                      style={{ color: "oklch(0.42 0.16 10)" }}
                    >
                      {msg.title}
                    </h3>
                    <p
                      className="text-base leading-relaxed"
                      style={{ color: "oklch(0.38 0.07 15)" }}
                    >
                      {msg.body}
                    </p>
                    <AnimatePresence>
                      {activeCard === i && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="mt-4 pt-4"
                          style={{
                            borderTop: "1px solid oklch(0.88 0.035 18)",
                          }}
                        >
                          <p
                            className="text-sm italic"
                            style={{ color: "oklch(0.58 0.12 15)" }}
                          >
                            Thank you for being exactly who you are. 🌹
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Love letter section ── */}
        <section className="relative py-20 px-4" data-ocid="letter.section">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative rounded-[2.5rem] p-8 sm:p-14 overflow-hidden"
              style={{
                background: "oklch(0.42 0.16 10)",
                boxShadow:
                  "0 30px 80px oklch(0.42 0.16 10 / 0.35), 0 0 0 1px oklch(0.58 0.18 12 / 0.3)",
              }}
            >
              {/* Decorative glows */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-44 h-44 opacity-15 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.92 0.04 20) 0%, transparent 70%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-36 h-36 opacity-15 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.88 0.055 15) 0%, transparent 70%)",
                }}
              />

              {/* Decorative symbols */}
              {(
                [
                  { sym: "✦", top: 18, right: 5 },
                  { sym: "◇", top: 52, right: 13 },
                  { sym: "✦", top: 82, right: 22 },
                ] as const
              ).map(({ sym, top, right }) => (
                <span
                  key={`${sym}-${top}`}
                  aria-hidden="true"
                  className="absolute text-sm opacity-20"
                  style={{
                    color: "oklch(0.92 0.04 20)",
                    top: `${top}%`,
                    right: `${right}%`,
                  }}
                >
                  {sym}
                </span>
              ))}

              <div className="relative z-10 text-center">
                <div className="text-3xl mb-6">🌹 💕 🌹</div>

                <h2
                  className="font-display text-4xl sm:text-5xl font-light leading-snug mb-8"
                  style={{ color: "oklch(0.97 0.012 45)" }}
                >
                  To My Beautiful Girl
                </h2>

                <div
                  className="space-y-5 text-lg sm:text-xl leading-relaxed text-left"
                  style={{ color: "oklch(0.93 0.025 25)" }}
                >
                  <p>
                    Today the world pauses to celebrate women — but for me, you
                    are someone worth celebrating every single moment of every
                    single day.
                  </p>
                  <p>
                    You are strong in ways that take my breath away. You are
                    kind in ways that make the world softer. You are funny,
                    brilliant, and achingly beautiful — and somehow you chose to
                    share your life with me.
                  </p>
                  <p>
                    On this Women&apos;s Day, I want you to know: I see you. I
                    admire you. I am endlessly grateful for you. You deserve all
                    the roses, all the stars, and every beautiful thing this
                    world has to offer.
                  </p>
                </div>

                <div
                  className="mt-10 pt-8 flex flex-wrap items-center justify-center gap-4"
                  style={{ borderTop: "1px solid oklch(0.72 0.14 20 / 0.35)" }}
                >
                  <span
                    className="font-display text-xl sm:text-2xl font-light tracking-wide"
                    style={{ color: "oklch(0.95 0.025 40)" }}
                    data-ocid="letter.signoff"
                  >
                    With infinite love, darlinggg🤗
                  </span>
                  <span className="animate-pulse-heart text-2xl">💗</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Closing quote section ── */}
        <section className="py-16 px-4 text-center" data-ocid="quote.section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl mx-auto"
          >
            <p
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-light italic leading-relaxed"
              style={{ color: "oklch(0.42 0.16 10)" }}
            >
              &ldquo;She is clothed with strength and dignity,
              <br />
              and she laughs without fear of the future.&rdquo;
            </p>
            <p
              className="mt-4 text-sm tracking-widest uppercase"
              style={{ color: "oklch(0.58 0.12 15)" }}
            >
              — Proverbs 31:25
            </p>

            <div className="flex justify-center gap-3 mt-8 text-2xl">
              {(
                [
                  { f: "🌸", delay: 0 },
                  { f: "🌺", delay: 0.2 },
                  { f: "🌹", delay: 0.4 },
                  { f: "🌺", delay: 0.6 },
                  { f: "🌸", delay: 0.8 },
                ] as const
              ).map(({ f, delay }) => (
                <motion.span
                  key={`${f}-${delay}`}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    delay,
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                  aria-hidden="true"
                >
                  {f}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Footer ── */}
        <footer
          className="relative py-10 px-4 text-center"
          style={{
            borderTop: "1px solid oklch(0.88 0.035 18)",
            background: "oklch(0.95 0.018 18)",
          }}
        >
          <div className="text-sm" style={{ color: "oklch(0.52 0.08 15)" }}>
            💕 Happy International Women&apos;s Day · March 8, 2026 💕
          </div>
          <div
            className="mt-3 text-xs"
            style={{ color: "oklch(0.62 0.06 15)" }}
          >
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "oklch(0.58 0.18 12)" }}
              data-ocid="footer.link"
            >
              caffeine.ai
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
