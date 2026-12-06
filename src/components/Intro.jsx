import { useEffect } from "react";

export default function Intro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="intro">
      <h1 className="intro-logo">MEMFLIX</h1>
    </div>
  );
}
