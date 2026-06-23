import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IdeasPreview from "./components/IdeasPreview";
import Categories from "./components/Categories";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6">

        <Navbar />

        <Hero />

        <IdeasPreview />

        <Categories/>

        <CTA/>

      </div>

    </main>
  );
}