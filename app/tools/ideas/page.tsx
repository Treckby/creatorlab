"use client";

import { useState } from "react";

export default function IdeasPage() {
  const [topic, setTopic] = useState("");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text);
};

  const generateIdeas = () => {
    setLoading(true);

setTimeout(() => {
  const hooks = [
    "No vas a creer esto sobre",
    "5 errores que todos cometen en",
    "Esto está volviéndose viral en",
    "Nadie te cuenta esto de",
    "La forma más fácil de empezar en",
    "Ideas que pueden hacerte viral con",
    "Lo que nadie sabe sobre",
  ];

  const formats = [
    "video corto estilo TikTok explicando",
    "top 5 ideas sobre",
    "guía rápida para crear contenido de",
    "ejemplos virales de",
    "tips que funcionan para",
  ];

  const ideas = Array.from({ length: 10 }, () => {
    const hook = hooks[Math.floor(Math.random() * hooks.length)];
    const format = formats[Math.floor(Math.random() * formats.length)];
    return `${hook} ${topic} - ${format} ${topic}`;
  });

  setIdeas(ideas);
  setLoading(false);
}, 800);
  };

return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom, #0f0f0f, #1a1a1a)",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial",
    }}
  >
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      
      {/* HEADER */}
      <h1 style={{ fontSize: 36, marginBottom: 10 }}>
        🚀 CreatorLab
      </h1>
      <p style={{ color: "#aaa", marginBottom: 30 }}>
        Genera ideas virales para TikTok, YouTube e Instagram en segundos
      </p>

      {/* INPUT CARD */}
      <div
        style={{
          background: "#1f1f1f",
          padding: 20,
          borderRadius: 12,
          border: "1px solid #333",
        }}
      >
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ej: fitness, curiosidades, gaming..."
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            border: "none",
            outline: "none",
            marginBottom: 12,
            fontSize: 16,
          }}
        />

        <button
          onClick={generateIdeas}
          disabled={!topic || loading}
          style={{
            width: "100%",
            padding: 12,
            borderRadius: 8,
            background: loading ? "#555" : "#4f46e5",
            color: "white",
            border: "none",
            cursor: "pointer",
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          {loading ? "Generando ideas..." : "✨ Generar ideas"}
        </button>
      </div>

      {/* RESULTS */}
      <div style={{ marginTop: 30 }}>
        {ideas.length > 0 && (
          <h2 style={{ marginBottom: 15 }}>🔥 Ideas generadas</h2>
        )}

        {ideas.map((idea, index) => (
          <div
            key={index}
            style={{
              background: "#1f1f1f",
              padding: 15,
              borderRadius: 10,
              marginBottom: 10,
              border: "1px solid #333",
            }}
          >
            {idea}
          </div>
        ))}
      </div>
    </div>
  </div>
);
}