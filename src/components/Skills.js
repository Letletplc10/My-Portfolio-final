export default function Skills() {
  return (
    <section className="bg-white/10 backdrop-blur-lg p-6 md:p-10 rounded-3xl shadow-xl w-full overflow-hidden">
      <div className="w-full">

        <h2 className="text-3xl md:text-4xl font-bold text-pink-300 mb-8">
          Interests
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">

          <div className="skill">Playing Instruments</div>
          <div className="skill">Digital Design</div>
          <div className="skill">Drawing</div>
          <div className="skill">Painting</div>
          <div className="skill">Creative writing</div>
          <div className="skill">Technology</div>

        </div>

      </div>

    </section>
  );
}