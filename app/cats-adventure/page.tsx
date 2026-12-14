"use client";

import { useState } from "react";

import ScaledCanvas from "@/components/game-layout/ScaledCanvas";
import GameElement from "@/components/game-layout/GameElement";
import GameButton from "@/components/game-layout/GameButton";
import AboutModal from "@/components/game-layout/AboutModal";
import VideoModal from "@/components/game-layout/VideoModal";

export default function TesteCena() {
  const [showAbout, setShowAbout] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [activeProject, setActiveProject] = useState(0);

  return (
    <ScaledCanvas>
      {/* Fundo */}
      <GameElement
        src="/cats-adventure/FundoCatsAdventure.png"
        zIndex={1}
      />


      {/* Botão About Me */}
      <GameButton
        normalSrc="/tiny-universe/AboutTheGame.png"
        pressedSrc="/tiny-universe/AboutTheGame.png"
        x={60}
        y={210}
        width={140}
        height={105}
        onClick={() => setShowAbout(true)}
        zIndex={10}
      />

      {/* Botão Video */}
      <GameButton
        normalSrc="/tiny-universe/Play.png"
        pressedSrc="/tiny-universe/Playclick.png"
        x={168}
        y={394}
        width={29}
        height={34}
        onClick={() => setShowVideo(true)}
        zIndex={10}
      />


      {/* Modal */}
      {showAbout && (
        <AboutModal
          src="/cats-adventure/AboutCatsAdventure.png"
          onClose={() => setShowAbout(false)}
        />
      )}

      {/* Modal Video */}
      {showVideo && (
        <VideoModal
          src="/cats-adventure/VideoCatsAdventure.mp4"
          onClose={() => setShowVideo(false)}
        />
      )}
    </ScaledCanvas>
  );
}
