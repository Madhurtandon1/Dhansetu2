// routes/officer.routes.js
import express from "express";
import {
  getAllApplications,
  getApplicationDetails,
  updateApplicationDecision,
} from "../controllers/officer.controller.js";

const router = express.Router();

router.get("/applications", getAllApplications);
router.get("/applications/:id", getApplicationDetails);
router.patch("/applications/:id/decision", updateApplicationDecision);

export default router;
