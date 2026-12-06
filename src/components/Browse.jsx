import { useState } from "react";
import { featured, rows, friend } from "../data.js";

const media = { width: "100%", aspectRatio: "16/9", objectFit: "cover", objectPosition: "center 25%", borderRadius: 4, background: "#333" };

function Card({ it, onPlay }) {
  return (
    <button className="thumb" onClick={() => onPlay(it)}>
      {it.img ? (
        <img src={it.img} alt={it.title} loading="lazy" style={media} />
      ) : (
        <video src={`${it.video}#t=0.5`} preload="metadata" muted playsInline style={media} />
      )}
      <span>{it.title}{it.video ? " ▶" : ""}</span>
    </button>
  );
}

export default function Browse({ onPlay, list, onRestart, onSlideshow }) {
  const [view, setView] = useState("home");
  const saved = rows.flatMap((r) => r.items).filter((it) => list.includes(it.id));

  const goTop = (v) => {
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goMemories = () => {
    setView("home");
    setTimeout(() => document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" }), 60);
  };

  return (
    <div className="browse">
      <nav className="nav">
        <button className="brand" onClick={onRestart}>MEMFLIX</button>
        <div className="links">
          <button className={view === "home" ? "active" : ""} onClick={() => goTop("home")}>Home</button>
          <button onClick={goMemories}>Memories</button>
          <button className={view === "list" ? "active" : ""} onClick={() => goTop("list")}>
            My List{list.length > 0 ? ` (${list.length})` : ""}
          </button>
        </div>
      </nav>

      {view === "home" ? (
        <>
          <header className="hero" style={{ backgroundImage: `url(${featured.img})` }}>
            <div className="hero-text">
              <h1>{featured.title}</h1>
              <p>{featured.desc}</p>
              <button className="btn-play" onClick={onSlideshow}>▶ Play</button>
            </div>
          </header>

          {rows.map((row, i) => (
            <section key={row.title} id={i === 0 ? "memories" : undefined} className="row">
              <h3>{row.title}</h3>
              <div className="row-items">
                {row.items.map((it) => <Card key={it.id} it={it} onPlay={onPlay} />)}
              </div>
            </section>
          ))}
        </>
      ) : (
        <section className="list-view">
          <button
            onClick={() => goTop("home")}
            style={{ marginBottom: "1rem", padding: ".4rem 1rem", border: "1px solid #fff6", borderRadius: 4 }}
          >
            ← Back
          </button>
          <h2>My List 💖</h2>
          {saved.length === 0 ? (
            <p className="empty">Your list is empty for now 🥹<br />Open any memory and tap "Add to My List" to save your favourites here.</p>
          ) : (
            <div className="list-grid">
              {saved.map((it) => <Card key={it.id} it={it} onPlay={onPlay} />)}
            </div>
          )}
        </section>
      )}

      <footer className="footer">
        <p>Made with <span className="heart">❤️</span> for {friend.name}</p>
        <small>Three hearts · Almost 4 years · Memflix © 2026</small>
      </footer>
    </div>
  );
}