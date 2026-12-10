// portfolio-six-psi-h81ubitqb7.vercel.app
"use client";

import { useState } from "react";

import ScaledCanvas from "@/components/game-layout/ScaledCanvas";
import GameElement from "@/components/game-layout/GameElement";
import GameButton from "@/components/game-layout/GameButton";
import AboutModal from "@/components/game-layout/AboutModal";
import ProjectCarousel from "@/components/game-layout/ProjectCarousel";

export default function TesteCena() {
    const [showAbout, setShowAbout] = useState(false);
    const [activeProject, setActiveProject] = useState(0);
    const [carouselBusy, setCarouselBusy] = useState(false);

    return (
        <ScaledCanvas>
            {/* Fundo */}
            <GameElement
                src="/initial-page/Fundo.png"
                zIndex={1}
            />

            {/* Carrossel de projetos */}
            <ProjectCarousel
                activeIndex={activeProject}
                onChange={setActiveProject}
                onBusyChange={setCarouselBusy}
            />

            {/* Botão About Me */}
            <GameButton
                normalSrc="/initial-page/Aboutme.png"
                pressedSrc="/initial-page/Aboutme.png"
                x={60}
                y={210}
                width={140}
                height={105}
                onClick={() => setShowAbout(true)}
                zIndex={10}
            />

            {/* View Details */}
            {!carouselBusy && (
            <GameButton
                normalSrc="/initial-page/Viewdetails.png"
                pressedSrc="/initial-page/Viewdetailsclick.png"
                x={140}
                y={448}
                width={80}
                height={28}
                href={
                    activeProject === 0
                        ? "/tiny-universe"
                        : "/cats-adventure"
                }
                zIndex={20}
            />
            )}
            {/* GitHub */}
            <GameButton
                normalSrc="/initial-page/Contatogit.png"
                pressedSrc="/initial-page/Contatogitclick.png"
                x={34}
                y={731}
                width={69}
                height={24}
                href="https://github.com/LemesBianca"
                external
            />

            {/* LinkedIn */}
            <GameButton
                normalSrc="/initial-page/Contatolinkedin.png"
                pressedSrc="/initial-page/Contatolinkedinclick.png"
                x={108}
                y={731}
                width={69}
                height={24}
                href="https://www.linkedin.com/in/bianca-lemess/"
                external
            />

            {/* E-mail */}
            <GameButton
                normalSrc="/initial-page/Contatoemail.png"
                pressedSrc="/initial-page/Contatoemailclick.png"
                x={182}
                y={731}
                width={69}
                height={24}
                href="mailto:biancalemes.e@gmail.com"
            />

            {/* WhatsApp */}
            <GameButton
                normalSrc="/initial-page/ContatoWhats.png"
                pressedSrc="/initial-page/ContatoWhatsclick.png"
                x={254}
                y={731}
                width={70}
                height={24}
                href="https://wa.me/5551981457787"
                external
            />

            {/* Modal */}
            {showAbout && (
                <AboutModal
                    src="/initial-page/Aboutmesemfundo.png"
                    onClose={() => setShowAbout(false)}
                />
            )}
        </ScaledCanvas>
    );
}
