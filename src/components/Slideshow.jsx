import { useEffect, useRef, useState } from "react";
import { rows } from "../data.js";
import "../slideshow.css";

const SONG = "/music/song.mp3";
const PHOTO_MS = 5000;
const FADE_MS = 900;
const items = rows.flatMap((r) => r.items); // photos first, then videos

// One shared audio object. It is started from the Play button click.
let bg = null;
function getMusic() {
  if (!bg) {
    bg = new Audio(SONG);
    bg.loop = true;
    bg.volume = 0.8;
    bg.preload = "auto";
  }
  return bg;
}
export function startMusic() {
  const a = getMusic();
  a.currentTime = 0;
  a.play().catch(() => {});
}

function Slide({ item, idx, cls, vidRef, onEnded }) {
  const isVideo = !!item.video;
  return (
    <div className={`slide ${cls}`}>
      {isVideo ? (
        <div className="slide-bg video-bg" />
      ) : (
        <div className="slide-bg" style={{ backgroundImage: `url(${item.img})` }} />
      )}
      <div className="slide-media">
        {isVideo ? (
          vidRef && <video ref={vidRef} src={item.video} autoPlay playsInline onEnded={onEnded} />
        ) : (
          <img src={item.img} alt={item.title} className={`kb${idx % 3}`} />
        )}
      </div>
      <div className="slide-caption">
        <h2>{item.title}</h2>
        <p>{item.desc}</p>
      </div>
    </div>
  );
}

const tapBtn = {
  position: "absolute", left: "50%", bottom: "5.5rem", transform: "translateX(-50%)", zIndex: 9,
  padding: ".6rem 1.3rem", border: "1px solid #fff8", borderRadius: 999, background: "#e50914",
  color: "#fff", fontSize: ".95rem", boxShadow: "0 6px 24px #000a",
};

export default function Slideshow({ onClose }) {
  const [i, setI] = useState(0);
  const [old, setOld] = useState(null);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const [muted, setMuted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const vid = useRef(null);
  const prevIdx = useRef(0);
  const touchX = useRef(0);
  const item = items[i];
  const isVideo = !!item.video;

  const next = () => (i + 1 >= items.length ? setDone(true) : setI(i + 1));
  const prev = () => setI(Math.max(0, i - 1));

  const tryPlay = () => {
    const p = getMusic().play();
    if (p && p.then) p.then(() => setBlocked(false)).catch(() => setBlocked(true));
  };

  // Lock page scroll behind the slideshow, stop music on exit
  useEffect(() => {
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = o;
      getMusic().pause();
    };
  }, []);

  // Keep the previous slide briefly for the cross-fade
  useEffect(() => {
    if (prevIdx.current === i) return;
    setOld({ item: items[prevIdx.current], idx: prevIdx.current });
    prevIdx.current = i;
    const t = setTimeout(() => setOld(null), FADE_MS);
    return () => clearTimeout(t);
  }, [i]);

  // Music plays on photos only, pauses on videos / pause / end
  useEffect(() => {
    const a = getMusic();
    a.muted = muted;
    if (done || paused || isVideo) a.pause();
    else tryPlay();
  }, [i, paused, done, isVideo, muted]);

  // If the browser still blocks it, start on the first tap / key press
  useEffect(() => {
    if (!blocked) return;
    const go = () => tryPlay();
    window.addEventListener("pointerdown", go, { once: true });
    window.addEventListener("keydown", go, { once: true });
    return () => {
      window.removeEventListener("pointerdown", go);
      window.removeEventListener("keydown", go);
    };
  }, [blocked]);

  // Auto-advance photos
  useEffect(() => {
    if (done || paused || isVideo) return;
    const t = setTimeout(next, PHOTO_MS);
    return () => clearTimeout(t);
  }, [i, paused, done, isVideo]);

  // Video play / pause (video keeps its own sound)
  useEffect(() => {
    const v = vid.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
  }, [i, paused]);

  // Keyboard
  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  // Swipe (phones)
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const d = e.changedTouches[0].clientX - touchX.current;
    if (d < -50) next();
    if (d > 50) prev();
  };

  return (
    <div className="show" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="show-top">
        <button onClick={onClose}>← Back</button>
        {!done && <span className="show-count">{i + 1} / {items.length}</span>}
        {!done ? (
          <div style={{ display: "flex", gap: ".5rem" }}>
            <button onClick={() => setMuted((m) => !m)} aria-label="Toggle music">{muted ? "🔇" : "🔊"}</button>
            <button onClick={() => setPaused((p) => !p)}>{paused ? "▶ Resume" : "⏸ Pause"}</button>
          </div>
        ) : <span />}
      </div>

      {done ? (
        <div className="show-end">
          <h1>The End 💖</h1>
          <p>Almost 4 years down, a lifetime to go. Thank you for being my people. 🥹✨</p>
          <button onClick={() => { setI(0); setDone(false); setPaused(false); startMusic(); }}>↻ Watch again</button>
        </div>
      ) : (
        <>
          {old && <Slide key={`old-${old.item.id}`} item={old.item} idx={old.idx} cls="out" />}
          <Slide key={item.id} item={item} idx={i} cls="in" vidRef={vid} onEnded={next} />
        </>
      )}

      {!done && blocked && !isVideo && !paused && (
        <button style={tapBtn} onClick={tryPlay}>🔊 Tap for music</button>
      )}

      {!done && (
        <>
          <button className="show-nav left" onClick={prev} aria-label="Previous">‹</button>
          <button className="show-nav right" onClick={next} aria-label="Next">›</button>
          <div className="show-bar">
            <div style={{ width: `${((i + 1) / items.length) * 100}%` }} />
          </div>
        </>
      )}
    </div>
  );
}