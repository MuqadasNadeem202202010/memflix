const icons = ["❤️", "✨", "💖", "🌸", "🦋", "⭐", "💫"];

export default function Background() {
  return (
    <div className="bg3d" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            fontSize: `${14 + ((i * 7) % 22)}px`,
            animationDuration: `${12 + ((i * 5) % 14)}s`,
            animationDelay: `${-((i * 3) % 15)}s`,
          }}
        >
          {icons[i % icons.length]}
        </span>
      ))}
    </div>
  );
}
