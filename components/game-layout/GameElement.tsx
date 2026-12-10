
interface GameElementProps {
  src: string;
  alt?: string;
  zIndex?: number;
  visible?: boolean;
}

export default function GameElement({
  src,
  alt = "",
  zIndex = 1,
  visible = true,
}: GameElementProps) {
  if (!visible) return null;

  return (
    <img
      src={src}
      alt={alt}
      width={360}
      height={800}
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
  );
}
