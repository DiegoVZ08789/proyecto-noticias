import { pool } from "../db.js";
import { askGemma } from "../services/ollamaService.js";

export async function askForNews(req, res) {
  try {
    const { question, newsId } = req.body;

    if (!question) {
      return res.status(400).json({ error: "La pregunta es obligatoria" });
    }

    let news = null;
    if (newsId) {
      const [rows] = await pool.query("SELECT * FROM news WHERE id = ?", [newsId]);
      if (rows.length > 0) news = rows[0];
    }

    const answer = await askGemma(question, news);

    await pool.query(
      "INSERT INTO ai_queries (news_id, question, answer) VALUES (?, ?, ?)",
      [news ? news.id : null, question, answer]
    );

    res.json({ answer });
  } catch (err) {
    console.error("Error askForNews:", err);
    res.status(500).json({ error: "Error consultando a Gemma" });
  }
}
