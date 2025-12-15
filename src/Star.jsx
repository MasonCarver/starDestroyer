import { useState, useEffect, useRef } from "react";
import { STAR_SIZE } from "./Space";

export default function Star({ id, position, destroyStar }) {
  const starRef = useRef(null);
  const [isDestroying, setIsDestroying] = useState(false);

  useEffect(() => {
    starRef.current?.focus();
  }, []);

  function handleClick() {
    if (isDestroying) return;

    setIsDestroying(true);

    setTimeout(() => {
      destroyStar(id);
    }, 300);
  }
  return (
    <div
      ref={starRef}
      className={`star ${isDestroying ? "destroying" : ""}`}
      tabIndex={0}
      onClick={handleClick}
      style={{
        left: position.x,
        top: position.y,
        width: STAR_SIZE,
        height: STAR_SIZE,
      }}
      role="button"
      aria-label="Star"
      title="Click to destroy"
    />
  );
}
