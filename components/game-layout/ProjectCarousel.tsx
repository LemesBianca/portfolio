
"use client";

import { useRef, useState } from "react";
import type { PointerEvent } from "react";

interface ProjectCarouselProps {
  activeIndex: number;
  onChange: (index: number) => void;
  onBusyChange?: (busy: boolean) => void;
}

const PROJECTS = [
  "/initial-page/ProjetoTinyUniverse.png",
  "/initial-page/ProjetoCatsAdventure.png",
];

const VIEWPORT = {
  left: 58,
  top: 337,
  width: 242,
  height: 149,
};

export default function ProjectCarousel({
  activeIndex,
  onChange,
  onBusyChange,
}: ProjectCarouselProps) {
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentDelta = useRef(0);
  const pointerId = useRef<number | null>(null);

  const viewportRef = useRef<HTMLDivElement>(null);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (isDragging.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    isDragging.current = true;
    pointerId.current = event.pointerId;
    startX.current = event.clientX;
    currentDelta.current = 0;

    event.currentTarget.setPointerCapture(event.pointerId);

    setDragging(true);
    onBusyChange?.(true);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging.current) return;
    if (pointerId.current !== event.pointerId) return;

    const viewportWidth =
      viewportRef.current?.getBoundingClientRect().width ??
      VIEWPORT.width;

    const scale = viewportWidth / VIEWPORT.width;

    const delta = (event.clientX - startX.current) / scale;

    currentDelta.current = delta;
    setDragOffset(delta);
  }

  function finishDrag() {
    if (!isDragging.current) return;

    const delta = currentDelta.current;

    isDragging.current = false;
    pointerId.current = null;
    currentDelta.current = 0;

    setDragging(false);
    setDragOffset(0);

    const next =
      delta < -35
        ? Math.min(activeIndex + 1, PROJECTS.length - 1)
        : delta > 35
          ? Math.max(activeIndex - 1, 0)
          : activeIndex;

    if (next !== activeIndex) {
      // O botão reaparece ao fim da transição (onTransitionEnd)
      onChange(next);
    } else if (delta === 0) {
      onBusyChange?.(false);
    }
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerId.current !== event.pointerId) return;

    finishDrag();
  }

  function handlePointerCancel(event: PointerEvent<HTMLDivElement>) {
    if (pointerId.current !== event.pointerId) return;

    isDragging.current = false;
    pointerId.current = null;
    currentDelta.current = 0;

    setDragging(false);
    setDragOffset(0);
    onBusyChange?.(false);
  }

  function handleLostPointerCapture(
    event: PointerEvent<HTMLDivElement>
  ) {
    if (pointerId.current !== event.pointerId) return;

    handlePointerCancel(event);
  }

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onLostPointerCapture={handleLostPointerCapture}
      style={{
        position: "absolute",
        left: VIEWPORT.left,
        top: VIEWPORT.top,
        width: VIEWPORT.width,
        height: VIEWPORT.height,
        overflow: "hidden",
        zIndex: 2,
        cursor: dragging ? "grabbing" : "grab",
        touchAction: "pan-y",
        userSelect: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -VIEWPORT.left,
          top: -VIEWPORT.top,
          width: 360 * PROJECTS.length,
          height: 800,
          display: "flex",
          transform: `translateX(${
            -activeIndex * 360 + dragOffset
          }px)`,
          transition: dragging
            ? "none"
            : "transform 220ms ease-out",
          pointerEvents: "none",
        }}
        onTransitionEnd={() => {
          if (!isDragging.current) onBusyChange?.(false);
        }}
      >
        {PROJECTS.map((src) => (
          <img
            key={src}
            src={src}
            alt="Projeto do portfólio"
            draggable={false}
            style={{
              width: 360,
              height: 800,
              flexShrink: 0,
              imageRendering: "pixelated",
              userSelect: "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}
