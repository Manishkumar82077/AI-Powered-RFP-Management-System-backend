import { Router } from "express";
import rfpRoutes from "./rfp";
import vendorRoutes from "./vendor";
import proposalRoutes from "./proposal";
import emailRoutes from "./email";

const router = Router();

// Group routes under their respective paths
router.use("/rfps", rfpRoutes);
router.use("/vendors", vendorRoutes);
router.use("/proposals", proposalRoutes);
router.use("/emails", emailRoutes);

export default router;