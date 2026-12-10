
"use client";

import { useEffect, useState, type ReactNode } from "react";
import AboutModal from "./AboutModal";

const BASE_WIDTH = 360;
const BASE_HEIGHT = 800;

interface ScaledCanvasProps {
  children: ReactNode;
}

export default function ScaledCanvas({
  children,
}: ScaledCanvasProps) {
  const [scale, setScale] = useState(1);
  const [showAbout, setShowAbout] = useState(false); 
  useEffect(() => {
    const updateScale = () => {
      const screenWidth = document.documentElement.clientWidth;

      const newScale = screenWidth / BASE_WIDTH;

      setScale(newScale);
    };

    updateScale();

    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: `${BASE_HEIGHT * scale}px`,
        overflow: "hidden",
      }}
    >
      <main
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: `${BASE_WIDTH}px`,
          height: `${BASE_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
      >
        {children}
      </main>
    </div>
  );
}
