import { Router } from "express";
import {
  createService,
  updateService,
  deleteService,
  getAllServices,
  getProviderServices
} from "../controllers/service.controller.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";

const router = Router();

// Providers manage services
router.post("/", requireAuth, requireRole("provider"), createService);
router.put("/:id", requireAuth, requireRole("provider"), updateService);
router.delete("/:id", requireAuth, requireRole("provider"), deleteService);

// Everyone can view services
router.get("/", getAllServices);

// Provider-specific services
router.get("/provider/:id", requireAuth, requireRole("provider"), getProviderServices);

export default router;