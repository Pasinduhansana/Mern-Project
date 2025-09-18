import express from "express";
import { getAllLandscapers, createLandscaper } from "../Controllers/landscaperController.js";

const router = express.Router();

router.get("/", getAllLandscapers);
router.post("/", createLandscaper);

export default router;
