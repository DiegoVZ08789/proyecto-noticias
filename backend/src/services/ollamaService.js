import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "gemma3";

export async function askGemma(question, news) {
  const prompt = news
    ? `Eres un asistente para una página de noticias.
Noticia:
Título: ${news.title}
Contenido: ${news.body}

Usuario pregunta: ${question}`
    : question;

  const response = await axios.post(`${OLLAMA_URL}/api/chat`, {
    model: OLLAMA_MODEL,
    stream: false,
    messages: [
      { role: "system", content: "Responde de forma clara y en español." },
      { role: "user", content: prompt }
    ]
  });

  // Ollama devuelve {message:{content:"..."}} o {choices:...} según versión.
  const data = response.data;
  if (data.message && data.message.content) return data.message.content;
  if (data.choices && data.choices[0]?.message?.content)
    return data.choices[0].message.content;

  return "No pude generar una respuesta en este momento.";
}
