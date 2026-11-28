const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

// Rota principal
app.get("/", (req, res) => {
  res.json({
    mensagem: "StudyAI Backend com Gemini 🚀",
  });
});

// Rota de resumo
app.post("/resumo", async (req, res) => {
  try {
    const { texto } = req.body;

    if (!texto) {
      return res.status(400).json({
        erro: "Texto não enviado.",
      });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const result = await model.generateContent(
      `Faça um resumo simples e objetivo do texto abaixo:

${texto}`
    );

    const resumo = result.response.text();

    res.json({
      resumo,
    });
  } catch (erro) {
    console.error(erro);

    res.status(500).json({
      erro: "Erro ao gerar resumo.",
    });
  }
});

app.listen(3000, () => {
  console.log("🚀 Servidor rodando na porta 3000");
});