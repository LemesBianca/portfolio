export default function Skills() {
  return (
    <section className="py-5 px-8">


      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Front-end
          </h3>

          <p className="text-zinc-400 mt-3">
            React / Next.js / TypeScript / Tailwind
          </p>
        </div>

        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Backend
          </h3>

          <p className="text-zinc-400 mt-3">
            Node.js / Prisma / PostgreSQL / REST APIs / Supabase
          </p>
        </div>
        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Game Development
          </h3>

          <p className="text-zinc-400 mt-3">
            Unity / C# / Gameplay Programming / Game Design
          </p>
        </div>
        <div className="bg-white text-black rounded-3xl p-8">
          <h3 className="text-2xl font-semibold mt-2">
            Tools
          </h3>

          <p className="text-zinc-400 mt-3">
            Git / GitHub / Vercel / Figma
          </p>
        </div>
      </div>
    </section>
  );
}
