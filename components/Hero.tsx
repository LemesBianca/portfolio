export default function Hero() {
  return (
    <section className="py-12">
      <p className="text-zinc-400 mb-8">
        Bianca Lemes
      </p>
    <div className="grid grid-cols-2 gap-4">
      <h1 className="text-right text-7xl md:text-8xl font-bold leading-none order-1">
        Game
      </h1>
    </div>

      <div className="mt-2">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <h1 className="text-right text-7xl md:text-8xl font-bold leading-none order-1 md:order-2">
            Developer
          </h1>

          <p className="md:block max-w-sm text-zinc-400 text-sm md:text-base order-2 md:order-1">
            Digital Games student focused on developing games with Unity and C#. 
            Experienced in gameplay programming, game mechanics, system implementation, 
            and collaborative game development.
          </p>
        </div>

      </div>
    </section>
  );
}