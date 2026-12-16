import { Router } from "express";
import { createLead } from "../controllers/lead.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/",requireAuth,createLead);

export default router;