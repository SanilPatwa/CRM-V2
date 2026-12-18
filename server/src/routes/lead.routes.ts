import { Router } from "express";
import { createLead,deleteLead,getLead,updateLead } from "../controllers/lead.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { addNote,getNotes } from "../controllers/note.controller.js";

const router = Router();
router.post("/",requireAuth,createLead);
router.get("/",requireAuth,getLead);
router.patch("/:id",requireAuth,updateLead);
router.delete("/:id",requireAuth,deleteLead)
router.post("/:id/notes",requireAuth,addNote);
router.get("/:id/notes",requireAuth,getNotes);

export default router;