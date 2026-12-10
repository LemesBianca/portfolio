
export default function Skills() {
  return (
    <section className="py-5 px-8">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Game Development
          </h3>

          <p className="text-zinc-500 mt-3">
            Unity / C# / 2D Game Development / Gameplay Programming
          </p>
        </div>

        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Gameplay Systems
          </h3>

          <p className="text-zinc-500 mt-3">
            Game Mechanics / Game Logic / Inventory Systems /
            Progression Systems / Enemy AI / Combat Systems
          </p>
        </div>

        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            2D Art & Animation
          </h3>

          <p className="text-zinc-500 mt-3">
            Pixel Art / Aseprite / Photoshop / 2D Animation /
            Sprite Design
          </p>
        </div>
      </div>
    </section>
  );
}
