import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none z-0"
      style={{
        transform: `translate(${position.x - 150}px, ${position.y - 150}px)`,
      }}
    />
  );
}