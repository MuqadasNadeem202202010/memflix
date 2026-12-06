import { useState } from "react";
import "../gate.css";

const PASSWORD = "14082023"; // ✏️ yahan apna password likho
const HINT = "Hint: the day our story began 💕"; // ✏️ apna hint likho

export default function Gate({ onUnlock }) {
  const [val, setVal] = useState("");
  const [wrong, setWrong] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (val.trim().toLowerCase() === PASSWORD.toLowerCase()) {
      onUnlock();
    } else {
      setWrong(true);
      setVal("");
      setTimeout(() => setWrong(false), 600);
    }
  };

  return (
    <div className="gate">
      <div className="gate-card">
        <div className="gate-lock">🔐</div>
        <h1>MEMFLIX</h1>
        <p>This little world is private. Enter the password to continue. 💖</p>
        <form onSubmit={submit}>
          <input
            className={wrong ? "shake" : ""}
            type="password"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            placeholder="Password"
            autoFocus
          />
          <button type="submit">Unlock 🔓</button>
        </form>
        <small className="gate-hint">{wrong ? "Oops, that's not it. Try again 🥺" : HINT}</small>
      </div>
    </div>
  );
}