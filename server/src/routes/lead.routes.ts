import { Router } from "express";
import { createLead,getLead,updateLead } from "../controllers/lead.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/",requireAuth,createLead);
router.get("/",requireAuth,getLead);
router.patch("/:id",requireAuth,updateLead);

export default router;