
"use client";

import GameElement from "./GameElement";

interface AboutModalProps {
  onClose: () => void;
  src: string;
}

export default function AboutModal({ onClose, src }: AboutModalProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        cursor: "pointer",
      }}
    >
      <GameElement
        src={src}
        zIndex={10000}
      />

      {/* Área do painel: clique aqui não fecha o modal */}
      <div
        onClick={(event) => event.stopPropagation()}
        style={{
          position: "absolute",
          left: 55,
          top: 200,
          width: 250,
          height: 125,
          zIndex: 10001,
          cursor: "default",
        }}
      />
    </div>
  );
}
