import InfoCard from "@/components/InfoCard";
import GameGallery from "@/components/GameGallery";

export default function TinyUniversePage() {

  const features = [
    "5×5 grid-based gameplay",
    "Cosmic object merging system",
    "Six levels of object evolution",
    "Chain reactions and cascading merges",
    "Special tools for manipulating objects",
    "Score and high score system",
    "Game Over and restart system",
    "Tutorial and gameplay instructions",
    "Music and sound effects",
    "Web browser version",
  ];

  const Challenges = [
    "Designing a merge system that could detect groups of connected objects on a grid and handle multiple merges in sequence.",
    "Creating a modular structure for gameplay systems such as the grid, items, merging, inventory and scoring.",
    "Designing simple instructions that allow new players to understand the game's mechanics without requiring a long tutorial.",
    "Preparing and testing the game for Web deployment and ensuring the final build worked correctly in a browser environment.",
  ];


  return (
    <main className="min-h-screen bg-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto border border-zinc-800 rounded-[40px] p-8 md:p-12">

        <div className="flex justify-center mb-16">
                    <div
                        className="
                        max-w-4xl
                        w-full
                        h-[320px]
                        rounded-[40px]
                        bg-cover
                        bg-center
                        overflow-hidden
                        "
                        style={{
                            backgroundImage: "url('/tiny-universe/CapaBaner.png')",
                        }}
                    />
                </div>

        <p className="text-center text-2xl text-zinc-200 max-w-5xl mx-auto leading-relaxed mb-15">
          This project was developed as an independent 2D casual game focused on merge-based gameplay. 
          The goal was to create a simple but engaging gameplay loop where players combine cosmic objects 
          to build their own tiny universe, while exploring game programming, system architecture, UI, 
          animations, audio and web deployment.
        </p>

        <p className="text-zinc-500 mb-0">
          .../Technologies ...
        </p>

        <div className="flex flex-wrap md:gap-7 justify-center mb-20">

          <button className="px-15 py-3 border border-zinc-500 rounded-full">
            Unity
          </button>
          <button className="px-15 py-3 border border-zinc-500 rounded-full">
            C#
          </button>
          <button className="px-15 py-3 border border-zinc-500 rounded-full">
            Aseprite
          </button>
          <button className="px-15 py-3 border border-zinc-500 rounded-full">
            Photoshop
          </button>
          <button className="px-15 py-3 border border-zinc-500 rounded-full">
            Git
          </button>

        </div>

        <div className="flex justify-end mb-24">
          <div className="max-w-2xl text-right">

            <h2 className="text-6xl font-light mb-5">
              The Development
            </h2>

            <p className="text-zinc-300 leading-relaxed ">
              Independently developed the project from prototype to a playable web release, 
              working across gameplay programming, game design, UI, audio, animation, testing and deployment.

                Designed and implemented the core gameplay systems, including the 5×5 grid, object placement, 
                merging, cascading reactions, scoring, special tools and game over conditions. I also created 
                the game's UI and instructional system, integrated audio and animations, balanced gameplay 
                progression, tested the game and prepared the final Web build for publication on itch.io.
            </p>

          </div>
        </div>

        <div className="relative border border-zinc-700 rounded-[40px] p-8 mb-20">
          <h2
            className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black px-6 text-4xl"
          >
            Gameplay Features
          </h2>

          <div className="grid md:grid-cols-5 gap-6 mt-8">
            {features.map((feature) => (
              <InfoCard key={feature}>
                {feature}
              </InfoCard>
            ))}
          </div>
        </div>

        <GameGallery
          images={[
            "/tiny-universe/Merge.mp4",
            "/tiny-universe/Cascate.mp4",
            "/tiny-universe/Fluid.mp4",
            "/tiny-universe/Star.mp4",
            "/tiny-universe/BlackHole.mp4",
            "/tiny-universe/GameOver.mp4",
          ]}
        />

        <div className="relative border border-zinc-700 rounded-[40px] p-8 mb-20 mt-20">
          <h2
            className="absolute -top-6 left-1/2 -translate-x-1/2 bg-black px-6 text-4xl"
          >
            Challenges
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {Challenges.map((Challenge) => (
              <InfoCard key={Challenge}>
                {Challenge}
              </InfoCard>
            ))}
          </div>
        </div>

        <h2 className="text-6xl mb-8">
          What I Learned
        </h2>

        <p className="max-w-2xl text-zinc-300 leading-relaxed">
          Developing Tiny Universe helped me improve my understanding of gameplay programming, 
          system architecture and the importance of separating game logic from presentation.

            I learned how to design interconnected gameplay systems, manage game states and create 
            mechanics that can be expanded without rewriting the entire project.

            I also gained practical experience with Unity Web builds, browser testing and publishing a playable game online.

            Most importantly, the project taught me how much iteration is involved in turning a simple gameplay 
            idea into a complete and understandable player experience.
        </p>

        <div className="flex justify-end mt-10">

          <div className="max-w-3xl">

            <h2 className="text-7xl font-light mb-8 text-right">
              Play the Game
            </h2>

            <a 
            
          href="https://lemesbianca.itch.io/tiny-universe"
          target="_blank"
          rel="noopener noreferrer"
          className="px-12 py-3 border border-zinc-800 rounded-full text-zinc-300
                      hover:bg-white hover:text-black transition-all duration-300
                      items-center justify-center flex"
        >
          
          Play on Itch.io
        </a>

          </div>

        </div>

      </div>
    </main>
  );
}