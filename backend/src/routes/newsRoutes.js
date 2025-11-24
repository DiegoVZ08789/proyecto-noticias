// backend/src/routes/newsRoutes.js
import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { getAllNews, createNews } from "../controllers/newsController.js";

const router = express.Router();

// __dirname para esta ruta
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carpeta donde se guardarán las imágenes
const uploadsDir = path.join(process.cwd(), "uploads/news");

// Configuración de multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

const upload = multer({ storage });

// GET /api/news
router.get("/", getAllNews);

// POST /api/news (admite JSON + archivo)
router.post("/", upload.single("image"), createNews);

export default router;
