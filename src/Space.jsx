import { useState, useEffect, useRef, useCallback } from "react";
import Star from "./Star";

export const STAR_SIZE = 18;
const INTERVAL_MS = 2500;

export default function Space() {
  const spaceRef = useRef(null);
  const [stars, setStars] = useState([]);

  const destroyStar = useCallback((id) => {
    setStars((prev) => prev.filter((star) => star.id !== id));
  }, []);

  function randomPosition() {
    const el = spaceRef.current;
    if (!el) return { x: 0, y: 0 };

    const { width, height } = el.getBoundingClientRect();

    const maxX = Math.max(0, width - STAR_SIZE);
    const maxY = Math.max(0, height - STAR_SIZE);

    return {
      x: Math.floor(Math.random() * maxX),
      y: Math.floor(Math.random() * maxY),
    };
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      setStars((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          position: randomPosition(),
        },
      ]);
    }, INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div ref={spaceRef} className="space">
      {stars.length === 0 && (
        <p style={{ color: "white" }}>Scanning space...</p>
      )}

      {stars.map((star) => (
        <Star
          key={star.id}
          id={star.id}
          position={star.position}
          destroyStar={destroyStar}
        />
      ))}
    </div>
  );
}
