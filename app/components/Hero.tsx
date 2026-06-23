export default function Hero() {
  return (
    <section className="text-center py-24">

      <h1 className="text-6xl font-bold mb-6">
        Encuentra tu próxima idea viral
      </h1>

      <p className="text-xl text-gray-400 max-w-2xl mx-auto">
        Miles de ideas para YouTube, TikTok,
        Shorts e Instagram.
      </p>

      <div className="mt-8 flex justify-center gap-4">

        <button className="bg-blue-600 px-6 py-3 rounded-xl">
          Generar Ideas
        </button>

        <button className="border border-gray-700 px-6 py-3 rounded-xl">
          Explorar Categorías
        </button>

      </div>

    </section>
  );
}