
"use client";

import { useState } from "react";

interface GameButtonProps {
  normalSrc: string;
  pressedSrc: string;
  x: number;
  y: number;
  width: number;
  height: number;
  href?: string;
  onClick?: () => void;
  zIndex?: number;
  external?: boolean;
}

export default function GameButton({
  normalSrc,
  pressedSrc,
  x,
  y,
  width,
  height,
  href,
  onClick,
  zIndex = 20,
  external = false,
}: GameButtonProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <>
      <img
        src={pressed ? pressedSrc : normalSrc}
        alt=""
        draggable={false}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 360,
          height: 800,
          zIndex,
          imageRendering: "pixelated",
          pointerEvents: "none",
          userSelect: "none",
        }}
      />

      <a
        href={href ?? "#"}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label="Abrir link"
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onClick={(event) => {
          if (onClick) {
            event.preventDefault();
            onClick();
          }
        }}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width,
          height,
          zIndex: zIndex + 1,
          display: "block",
          cursor: "pointer",
          background: "transparent",
          touchAction: "manipulation",
        }}
      />
    </>
  );
}
