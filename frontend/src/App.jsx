import { useState } from "react";

export default function App() {
  const [texto, setTexto] = useState("");
  const [resumo, setResumo] = useState("");

  function gerarResumo() {
    setResumo(
      texto.length > 0
        ? texto.substring(0, 150) + "..."
        : "Digite um texto primeiro."
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1>🧠 StudyAI</h1>

      <p>Assistente inteligente para estudos.</p>

      <textarea
        rows="8"
        placeholder="Cole um texto aqui..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        style={{
          width: "80%",
          maxWidth: "800px",
          padding: "15px",
          borderRadius: "10px",
        }}
      />

      <br />
      <br />

      <button onClick={gerarResumo}>
        📄 Gerar Resumo
      </button>

      <div
        style={{
          marginTop: "30px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <h2>Resumo</h2>
        <p>{resumo}</p>
      </div>
    </div>
  );
}