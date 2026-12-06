import { useEffect, useRef, useState } from "react";
import { rows } from "../data.js";
import "../slideshow.css";

const SONG = "/music/song.mp3";
const PHOTO_MS = 5000;
const FADE_MS = 900;
const items = rows.flatMap((r) => r.items); // photos first, then videos

function Slide({ item, idx, cls, vidRef, onEnded }) {
  const isVideo = !!item.video;
  return (
    <div className={`slide ${cls}`}>
      {isVideo ? (
        <div className="slide-bg video-bg" />
      ) : (
        <div className="slide-bg" style={{ backgroundImage: `url(${item.img})` }} />
      )}
      <div className="slide-shine" />
      <div className="slide-stage">
        <div className="memory-tag">
          <span>MEMORY</span>
          <strong>{String(idx + 1).padStart(2, "0")}</strong>
        </div>
        <div className="slide-media">
          {isVideo ? (
            vidRef && <video ref={vidRef} src={item.video} autoPlay playsInline onEnded={onEnded} />
          ) : (
            <img src={item.img} alt={item.title} className={`kb${idx % 3}`} />
          )}
          <div className="frame-glow" />
        </div>
        <div className="slide-caption">
          <span className="caption-heart" aria-hidden="true">♥</span>
          <div>
            <h2>{item.title}</h2>
            <p>{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Slideshow({ onClose }) {
  const [i, setI] = useState(0);
  const [old, setOld] = useState(null);
  const [paused, setPaused] = useState(false);
  const [done, setDone] = useState(false);
  const music = useRef(null);
  const vid = useRef(null);
  const prevIdx = useRef(0);
  const touchX = useRef(0);
  const item = items[i];
  const isVideo = !!item.video;

  const next = () => (i + 1 >= items.length ? setDone(true) : setI(i + 1));
  const prev = () => setI(Math.max(0, i - 1));

  // Lock page scroll behind the slideshow
  useEffect(() => {
    const o = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = o; };
  }, []);

  // Keep the previous slide briefly for the cross-fade
  useEffect(() => {
    if (prevIdx.current === i) return;
    setOld({ item: items[prevIdx.current], idx: prevIdx.current });
    prevIdx.current = i;
    const t = setTimeout(() => setOld(null), FADE_MS);
    return () => clearTimeout(t);
  }, [i]);

  // Background song
  useEffect(() => {
    const a = new Audio(SONG);
    a.loop = true;
    a.volume = 0.8;
    music.current = a;
    return () => a.pause();
  }, []);

  // Music plays on photos only, pauses on videos / pause / end
  useEffect(() => {
    const a = music.current;
    if (!a) return;
    if (done || paused || isVideo) a.pause();
    else a.play().catch(() => {});
  }, [i, paused, done, isVideo]);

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
      <div className="show-hearts" aria-hidden="true">
        {["♥", "♡", "♥", "♡", "♥", "♡", "♥"].map((heart, index) => (
          <span
            key={index}
            style={{
              "--heart-x": `${8 + index * 14}%`,
              "--heart-delay": `${index * 1.1}s`,
              "--heart-size": `${13 + (index % 3) * 7}px`,
            }}
          >
            {heart}
          </span>
        ))}
      </div>
      <div className="show-top">
        <button className="show-back" onClick={onClose}><span>←</span> Back</button>
        <div className="show-brand">MEMFLIX <span>MEMORIES</span></div>
        {!done && <span className="show-count">{i + 1} / {items.length}</span>}
      </div>

      {done ? (
        <div className="show-end">
          <div className="end-ring">
            <span>♥</span>
          </div>
          <p className="end-kicker">THREE HEARTS · ONE STORY</p>
          <h1>Forever our story.</h1>
          <p>Almost 4 years down, a lifetime to go.<br />Thank you for being my people. 🥹✨</p>
          <div className="end-actions">
            <button className="end-primary" onClick={() => { setI(0); setDone(false); setPaused(false); }}>
              <span>↻</span> Watch again
            </button>
            <button className="end-secondary" onClick={onClose}>Close memories</button>
          </div>
        </div>
      ) : (
        <>
          {old && <Slide key={`old-${old.item.id}`} item={old.item} idx={old.idx} cls="out" />}
          <Slide key={item.id} item={item} idx={i} cls="in" vidRef={vid} onEnded={next} />
        </>
      )}

      {!done && (
        <>
          <button className="show-nav left" onClick={prev} aria-label="Previous"><span>‹</span></button>
          <button className="show-nav right" onClick={next} aria-label="Next"><span>›</span></button>
          <button className="show-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Resume" : "Pause"}>
            {paused ? "▶" : "Ⅱ"}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
          <div className="show-dots" aria-label="Memory progress">
            {items.map((it, index) => (
              <button
                key={it.id}
                className={index === i ? "active" : index < i ? "seen" : ""}
                onClick={() => setI(index)}
                aria-label={`Go to memory ${index + 1}`}
              />
            ))}
          </div>
          <div className="show-bar">
            <div style={{ width: `${((i + 1) / items.length) * 100}%` }} />
          </div>
        </>
      )}
    </div>
  );
}