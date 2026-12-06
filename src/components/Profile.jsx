import { friend } from "../data.js";

export default function Profile({ onPick }) {
  return (
    <div className="profile">
      <h2>Who's Watching?</h2>
      <button className="profile-card" onClick={onPick}>
        <img src={friend.avatar} alt={friend.name} />
        <span>{friend.name}</span>
      </button>
    </div>
  );
}
