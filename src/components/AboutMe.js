

export default function AboutMe({ setActive })  {
  return (
    <section className="bg-white/10 backdrop-blur-lg p-6 md:p-10 rounded-3xl shadow-xl w-full overflow-hidden">

      <div className="flex flex-col md:flex-row items-center gap-10">

        

        <div className="w-full">

          <h2 className="text-3xl md:text-4xl font-bold text-pink-300 mb-4">
            About Me
          </h2>

          <p className="text-lg md:text-xl text-white/90 leading-relaxed">
            I’m Melonie Antonio, a creative and passionate individual who loves designing aesthetic and meaningful digital experiences.
          </p>

          <p className="mt-4 text-lg md:text-xl text-white/80 leading-relaxed">
            I am playful, kind, passionate, hardworking, and always eager to learn new things.
          </p>

        </div>

      </div>

    </section>
  );
}