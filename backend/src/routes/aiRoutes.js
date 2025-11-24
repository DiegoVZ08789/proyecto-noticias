import { Router } from "express";
import { askForNews } from "../controllers/aiController.js";

const router = Router();

router.post("/ask", askForNews);

export default router;
