"use client";

interface VideoModalProps {
  onClose: () => void;
  src: string;
}

export default function VideoModal({ onClose, src }: VideoModalProps) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <video
        src={src}
        controls
        autoPlay
        playsInline
        onEnded={onClose}
        onClick={(event) => event.stopPropagation()}
        style={{
          width: 320,
          maxHeight: "90%",
          cursor: "default",
        }}
      >
        Seu navegador não suporta vídeos.
      </video>
    </div>
  );
}