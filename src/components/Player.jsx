import { useEffect } from "react";
import { rows } from "../data.js";

const box = { width: "100%", maxHeight: "70vh", objectFit: "contain", background: "#000" };
const back = { left: "1.2rem", right: "auto", fontSize: "1rem", padding: ".4rem 1rem", border: "1px solid #fff6", borderRadius: 4, background: "#000a" };

export default function Player({ item, saved, onToggle, onClose, onChange }) {
  const allItems = rows.flatMap((row) => row.items);
  const index = allItems.findIndex((it) => it.id === item.id);
  const hasPrevious = index > 0;
  const hasNext = index >= 0 && index < allItems.length - 1;

  const previous = () => {
    if (hasPrevious) onChange(allItems[index - 1]);
  };
  const next = () => {
    if (hasNext) onChange(allItems[index + 1]);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") previous();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, index, item.id]);

  return (
    <div className="player" onClick={onClose}>
      <button className="close" style={back} onClick={onClose}>← Back</button>
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      {index >= 0 && <span className="player-count">{index + 1} / {allItems.length}</span>}
      <div className="player-box" onClick={(e) => e.stopPropagation()}>
        {item.video ? (
          <video src={item.video} controls autoPlay playsInline style={box} />
        ) : (
          <img src={item.img} alt={item.title} style={box} />
        )}
        {hasPrevious && (
          <button className="player-arrow player-arrow-left" onClick={(e) => { e.stopPropagation(); previous(); }} aria-label="Previous memory">
            ‹
          </button>
        )}
        {hasNext && (
          <button className="player-arrow player-arrow-right" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next memory">
            ›
          </button>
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