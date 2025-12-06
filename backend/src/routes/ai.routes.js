import express from "express";
import fileUpload from "express-fileupload";
import { extractTextFromImage, convertSpeechToText } from "../controllers/ai.controller.js";

const router = express.Router();

router.use(fileUpload());

router.post("/ocr", extractTextFromImage);
router.post("/speech", convertSpeechToText);

export default router;
