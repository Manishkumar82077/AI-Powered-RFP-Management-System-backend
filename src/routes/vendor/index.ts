import { Router } from "express";
import createVendor from "../../controllers/vendor/createVendor";
import getAllVendors from "../../controllers/vendor/getAllVendors";
import getVendorById from "../../controllers/vendor/getVendorById";
import updateVendor from "../../controllers/vendor/updateVendor";
import deleteVendor from "../../controllers/vendor/deleteVendor";

const router = Router();

router.post("/create", createVendor);
router.get("/list", getAllVendors);
router.get("/single/:id", getVendorById);
router.put("/update/:id", updateVendor);
router.delete("/delete/:id", deleteVendor);

export default router;
