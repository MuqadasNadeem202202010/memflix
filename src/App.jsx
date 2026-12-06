import { useState } from "react";
import Background from "./components/Background.jsx";
import Intro from "./components/Intro.jsx";
import Profile from "./components/Profile.jsx";
import Browse from "./components/Browse.jsx";
import Player from "./components/Player.jsx";
import Slideshow from "./components/Slideshow.jsx";

export default function App() {
  const [stage, setStage] = useState("intro"); // intro -> profile -> browse
  const [playing, setPlaying] = useState(null);
  const [show, setShow] = useState(false);
  const [list, setList] = useState([]);

  const toggle = (id) =>
    setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const restart = () => {
    setPlaying(null);
    setShow(false);
    setStage("intro");
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Background />
      {stage === "intro" && <Intro onDone={() => setStage("profile")} />}
      {stage === "profile" && <Profile onPick={() => setStage("browse")} />}
      {stage === "browse" && (
        <Browse onPlay={setPlaying} list={list} onRestart={restart} onSlideshow={() => setShow(true)} />
      )}
      {playing && (
        <Player
          item={playing}
          saved={list.includes(playing.id)}
          onToggle={() => toggle(playing.id)}
          onClose={() => setPlaying(null)}
          onChange={setPlaying}
        />
      )}
      {show && <Slideshow onClose={() => setShow(false)} />}
    </>
  );
}