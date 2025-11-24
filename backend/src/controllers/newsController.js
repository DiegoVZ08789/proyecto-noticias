// backend/src/controllers/newsController.js
import { pool } from "../db.js"; // ajusta la ruta si es distinta

// GET /api/news?category=mundo
export const getAllNews = async (req, res) => {
  try {
    const { category } = req.query;

    let rows;
    if (category) {
      const [result] = await pool.query(
        "SELECT * FROM news WHERE category = ? ORDER BY created_at DESC",
        [category]
      );
      rows = result;
    } else {
      const [result] = await pool.query(
        "SELECT * FROM news ORDER BY created_at DESC"
      );
      rows = result;
    }

    res.json(rows);
  } catch (err) {
    console.error("Error obteniendo noticias", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

// POST /api/news
export const createNews = async (req, res) => {
  try {
    const { title, body, author, imageUrl, category } = req.body;

    const categoryValue = category || "general";

    let image_url = imageUrl || null;
    let image_path = null;

    if (req.file) {
      image_path = `/uploads/news/${req.file.filename}`;
    }

    const [result] = await pool.query(
      "INSERT INTO news (title, category, body, author, image_url, image_path) VALUES (?, ?, ?, ?, ?, ?)",
      [title, categoryValue, body, author || null, image_url, image_path]
    );

    const [rows] = await pool.query("SELECT * FROM news WHERE id = ?", [
      result.insertId,
    ]);

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("Error creando noticia", err);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
