const categories = [
  "YouTube",
  "TikTok",
  "Shorts",
  "Historia",
  "Ciencia",
  "Tecnología",
  "Finanzas",
  "Negocios",
];

export default function Categories() {
  return (
    <section className="py-20">

      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          Explora categorías
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {categories.map((category) => (
          <div
            key={category}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center hover:border-blue-500 cursor-pointer transition"
          >
            {category}
          </div>
        ))}

      </div>

    </section>
  );
}