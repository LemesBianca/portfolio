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
        src="/tiny-universe/FundoTinyUniverse.png"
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

      {/* Play on itch.io */}
      <GameButton
        normalSrc="/tiny-universe/PlayOn.png"
        pressedSrc="/tiny-universe/PlayOnclick.png"
        x={98}
        y={737}
        width={161}
        height={30}
        href="https://lemesbianca.itch.io/tiny-universe"
        external
      />

      {/* Modal */}
      {showAbout && (
        <AboutModal
          src="/tiny-universe/AboutTinyUniverse.png"
          onClose={() => setShowAbout(false)}
        />
      )}

      {/* Modal Video */}
      {showVideo && (
        <VideoModal
          src="/tiny-universe/VideoTinyUniverse.mp4"
          onClose={() => setShowVideo(false)}
        />
      )}
    </ScaledCanvas>
  );
}
