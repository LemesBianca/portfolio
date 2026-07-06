export default function Hero() {
  return (
    <section className="py-12">
      <p className="text-zinc-400 mb-8">
        Bianca Lemes
      </p>

      <h1 className="text-7xl md:text-8xl font-bold leading-none">
        Full-Stack & Game 
      </h1>

      <div className="mt-2">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <h1 className="text-7xl md:text-8xl font-bold leading-none order-1 md:order-2">
            Developer
          </h1>

          <p className="hidden md:block max-w-sm text-zinc-400 text-sm md:text-base order-2 md:order-1">
            Digital Games student building modern web applications and gameplay systems with React, 
            Next.js, TypeScript, Unity and C#. 
          </p>
        </div>

      </div>
    </section>
  );
}