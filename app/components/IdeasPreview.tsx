const ideas = [
  {
    category: "Historia",
    title: "La guerra que duró menos de 40 minutos",
  },
  {
    category: "Ciencia",
    title: "¿Qué pasaría si desapareciera la gravedad durante 5 segundos?",
  },
  {
    category: "YouTube Shorts",
    title: "3 datos curiosos que parecen falsos pero son reales",
  },
];

export default function IdeasPreview() {
  return (
    <section className="py-20">

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          Ideas listas para usar
        </h2>

        <p className="text-gray-400">
          Descubre contenido para tu próximo video en segundos.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {ideas.map((idea, index) => (
          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
          >
            <span className="text-blue-400 text-sm">
              {idea.category}
            </span>

            <h3 className="text-xl font-semibold mt-3">
              {idea.title}
            </h3>
          </div>
        ))}

      </div>

    </section>
  );
}