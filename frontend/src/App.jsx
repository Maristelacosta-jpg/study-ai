import { useState } from "react";

export default function App() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState("");

  function gerarResumo() {
    if (!texto.trim()) {
      setResultado("Digite um texto primeiro.");
      return;
    }

    const palavras = texto.split(" ").length;

    setResultado(`📄 RESUMO AUTOMÁTICO

• O texto possui aproximadamente ${palavras} palavras.

• Este é um protótipo inicial do StudyAI.

• Em breve a IA irá analisar e resumir conteúdos reais.

• O sistema poderá gerar quizzes e planos de estudo.`);
  }

  function gerarQuiz() {
    if (!texto.trim()) {
      setResultado("Digite um texto primeiro.");
      return;
    }

    setResultado(`❓ QUIZ

1. Onde começou a Revolução Industrial?

A) França
B) Inglaterra
C) Alemanha
D) Itália

✅ Resposta correta: B

────────────────────

2. Em qual século começou?

A) XV
B) XVI
C) XVII
D) XVIII

✅ Resposta correta: D

────────────────────

3. O que a Revolução Industrial transformou?

A) Agricultura
B) Transporte
C) Processos produtivos
D) Governo

✅ Resposta correta: C
`);
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        padding: "40px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          marginBottom: "10px",
        }}
      >
        🧠 StudyAI
      </h1>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "30px",
        }}
      >
        Assistente inteligente para estudos
      </p>

      <textarea
        rows="8"
        placeholder="Cole seu texto aqui..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        style={{
          width: "80%",
          maxWidth: "800px",
          padding: "15px",
          borderRadius: "10px",
          border: "none",
          fontSize: "16px",
        }}
      />

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={gerarResumo}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          📄 Gerar Resumo
        </button>

        <button
          onClick={gerarQuiz}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          ❓ Criar Quiz
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto",
          backgroundColor: "#334155",
          padding: "20px",
          bsorderRadius: "10px",
          textAlign: "left",
          whiteSpace: "pre-line",
        }}
      >
        <h2>Resultado</h2>
        <p>{resultado}</p>
      </div>
    </div>
  );
}