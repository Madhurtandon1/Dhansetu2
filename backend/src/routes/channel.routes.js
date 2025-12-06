import express from "express";
import { uploadCSV, getFinancialData } from "../controllers/channel.controller.js";
import multer from "multer";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get("/financial-data", getFinancialData);
router.post("/upload-csv", upload.single("file"), uploadCSV);

export default router;
