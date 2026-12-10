
export default function About() {
  return (
    <section className="py-10 border-b border-zinc-800">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-zinc-500">
            ... / About me ...
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-zinc-400">
            Hi! I'm Bianca, a Digital Games student focused on
            game development with Unity and C#. I have hands-on
            experience developing 2D games, implementing gameplay
            mechanics, and building systems that bring game
            concepts to life.
          </p>

          <p className="text-zinc-400">
            Through projects like Tiny Universe, Isle Adventure,
            and Cat's Adventure, I've worked on gameplay systems,
            game logic, progression mechanics, inventory systems,
            enemy AI, and user interfaces. I also have experience
            with pixel art and 2D animation, allowing me to
            contribute to different aspects of game development.
          </p>

          <p className="text-zinc-400">
            I enjoy solving technical challenges, experimenting
            with gameplay ideas, and working both independently
            and collaboratively to develop interactive experiences.
          </p>
        </div>
      </div>
    </section>
  );
}
