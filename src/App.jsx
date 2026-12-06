import { useState } from "react";
import { rows } from "./data.js";
import Background from "./components/Background.jsx";
import Gate from "./components/Gate.jsx";
import Intro from "./components/Intro.jsx";
import Profile from "./components/Profile.jsx";
import Browse from "./components/Browse.jsx";
import Player from "./components/Player.jsx";
import Slideshow, { startMusic } from "./components/Slideshow.jsx";

const KEY = "memflix-unlocked";
const wasUnlocked = () => {
  try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; }
};
const all = rows.flatMap((r) => r.items); // photos first, then videos

export default function App() {
  const [stage, setStage] = useState(wasUnlocked() ? "intro" : "gate"); // gate -> intro -> profile -> browse
  const [playing, setPlaying] = useState(null);
  const [show, setShow] = useState(false);
  const [list, setList] = useState([]);

  const unlock = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setStage("intro");
  };

  const toggle = (id) =>
    setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const openSlideshow = () => {
    startMusic(); // starts inside the click, so the browser allows it
    setShow(true);
  };

  const restart = () => {
    setPlaying(null);
    setShow(false);
    setStage("intro");
    window.scrollTo(0, 0);
  };

  const idx = playing ? all.findIndex((x) => x.id === playing.id) : -1;
  const go = (step) => setPlaying(all[(idx + step + all.length) % all.length]);

  return (
    <>
      <Background />
      {stage === "gate" && <Gate onUnlock={unlock} />}
      {stage === "intro" && <Intro onDone={() => setStage("profile")} />}
      {stage === "profile" && <Profile onPick={() => setStage("browse")} />}
      {stage === "browse" && (
        <Browse onPlay={setPlaying} list={list} onRestart={restart} onSlideshow={openSlideshow} />
      )}
      {playing && (
        <Player
          item={playing}
          index={idx}
          total={all.length}
          saved={list.includes(playing.id)}
          onToggle={() => toggle(playing.id)}
          onClose={() => setPlaying(null)}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
        />
      )}
      {show && <Slideshow onClose={() => setShow(false)} />}
    </>
  );
}