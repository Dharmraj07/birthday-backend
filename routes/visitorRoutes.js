import express from "express";
import { trackVisit, getAllEntries } from "../controllers/visitorController.js";

const router = express.Router();

// POST → Track visitor entry
router.post("/track-visit", trackVisit);

// GET → Retrieve all entries
router.get("/entries", getAllEntries);

export default router;
