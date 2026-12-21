import Link from "next/link";

export const metadata = {
  title: "EP.002 · نفق عبر الأرض · Builder Studio",
  description:
    "Build Studio episode 2 preview: a tunnel through the Earth and a 42-minute fall.",
};

/*
 * EP.002 ships as a self-contained Vite/React studio built with
 * vite-plugin-singlefile and served from public/episodes/EP002-tunnel-through-earth.
 * This route only frames it so the Next.js preview exposes the episode at /ep002;
 * the standalone file stays usable on its own (see the header link).
 */
const film = "/episodes/EP002-tunnel-through-earth/index.html";

export default function EpisodeTwo() {
  return (
    <main
      style={{
        display: "grid",
        gridTemplateRows: "auto 1fr",
        height: "100dvh",
        background: "#101114",
        color: "#f5f5f7",
        fontFamily: "Cairo, Arial, sans-serif",
      }}
    >
      <header
        style={{
          alignItems: "center",
          borderBottom: "1px solid #303136",
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          justifyContent: "space-between",
          padding: "10px 16px",
        }}
      >
        <div style={{ display: "grid", gap: 2 }}>
          <strong style={{ fontSize: 14, letterSpacing: 0.4 }}>
            Builder Studio · EP.002 — نفق عبر الأرض
          </strong>
          <span style={{ color: "#a0a1ac", fontSize: 12 }}>
            ٩:٠٠ · ١١ فصلًا · ماذا لو حفرت نفقًا عبر الأرض وقفزت فيه؟
          </span>
        </div>
        <nav style={{ display: "flex", gap: 8 }}>
          <Link href="/" style={pill}>
            → الاستوديو
          </Link>
          <a href={film} target="_blank" rel="noreferrer" style={pill}>
            افتح الفيلم منفردًا ↗
          </a>
        </nav>
      </header>
      <iframe
        src={film}
        title="EP.002 · نفق عبر الأرض"
        allow="fullscreen; autoplay; microphone; display-capture"
        allowFullScreen
        style={{ border: 0, height: "100%", width: "100%" }}
      />
    </main>
  );
}

const pill = {
  alignItems: "center",
  background: "#1a1b1f",
  border: "1px solid #303136",
  borderRadius: 999,
  color: "#f5f5f7",
  display: "inline-flex",
  fontSize: 12,
  minHeight: 32,
  padding: "0 14px",
  textDecoration: "none",
} as const;
