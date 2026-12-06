import { useEffect, useRef } from "react";

const box = { width: "100%", maxHeight: "70vh", objectFit: "contain", background: "#000" };
const back = { left: "1.2rem", right: "auto", fontSize: "1rem", padding: ".4rem 1rem", border: "1px solid #fff6", borderRadius: 4, background: "#000a" };
const arrow = {
  position: "fixed", top: "50%", transform: "translateY(-50%)", zIndex: 60,
  width: 48, height: 48, borderRadius: "50%", border: "1px solid #fff6",
  background: "#000b", color: "#fff", fontSize: "2rem", lineHeight: 1,
  display: "flex", alignItems: "center", justifyContent: "center", paddingBottom: 4,
};
const counter = { position: "fixed", top: "1.2rem", left: "50%", transform: "translateX(-50%)", zIndex: 60, color: "#fffb", fontSize: ".85rem", letterSpacing: ".08em" };

export default function Player({ item, index, total, saved, onToggle, onClose, onPrev, onNext }) {
  const touchX = useRef(0);

  useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, onNext, onPrev]);

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    const d = e.changedTouches[0].clientX - touchX.current;
    if (d < -60) onNext();
    if (d > 60) onPrev();
  };

  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <div className="player" onClick={onClose} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button className="close" style={back} onClick={stop(onClose)}>← Back</button>
      <button className="close" onClick={stop(onClose)} aria-label="Close">✕</button>
      <span style={counter}>{index + 1} / {total}</span>

      <button style={{ ...arrow, left: ".6rem" }} onClick={stop(onPrev)} aria-label="Previous">‹</button>
      <button style={{ ...arrow, right: ".6rem" }} onClick={stop(onNext)} aria-label="Next">›</button>

      <div className="player-box" key={item.id} onClick={(e) => e.stopPropagation()}>
        {item.video ? (
          <video src={item.video} controls autoPlay playsInline style={box} />
        ) : (
          <img src={item.img} alt={item.title} style={box} />
        )}
        <div className="player-info">
          <h2>{item.title}</h2>
          <p>{item.desc}</p>
          <button className="btn-list" onClick={onToggle}>
            {saved ? "❤️ In My List" : "🤍 Add to My List"}
          </button>
        </div>
      </div>
    </div>
  );
}