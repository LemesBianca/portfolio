export default function About() {
  return (
    <section className="py-3">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <p className="text-zinc-500">
            ... / About me ...
          </p>
        </div>


        <div className="space-y-3">
          <p className="text-zinc-400">
            Hi! I'm Bianca, a Digital Games student and Full-Stack Developer 
            passionate about building both interactive games and modern web applications.
          </p>

          <p className="text-zinc-400">
            I enjoy designing gameplay systems, developing full-stack software, and 
            solving technical challenges through clean, scalable solutions. Whether 
            I'm creating a game in Unity or building a web platform with React and TypeScript, 
            I'm always focused on delivering engaging user experiences while continuously learning new technologies.
          </p>
        </div>

      </div>
    </section>
  );
}