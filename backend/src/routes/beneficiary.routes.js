import express from "express";
import { getBeneficiaryApplications } from "../controllers/beneficiary.controller.js";

const router = express.Router();
router.get("/applications/:aadhaar", getBeneficiaryApplications);

export default router;
