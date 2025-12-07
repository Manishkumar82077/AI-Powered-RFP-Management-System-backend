import { Router } from "express";
import createRfpWithAI from "../../controllers/rfp/createRfpWithAI";
import getAllRfps from "../../controllers/rfp/getAllRfps";
import getRfpById from "../../controllers/rfp/getRfpById";
import updateRfp from "../../controllers/rfp/updateRfp";
import addVendorsToRfp from "../../controllers/rfp/addVendorsToRfp";
import sendRfpEmail from "../../controllers/rfp/sendRfpEmail";

const router = Router();

router.get("/list", getAllRfps);
router.post("/create-with-ai", createRfpWithAI);
router.get("/single/:id", getRfpById);
router.put("/update/:id", updateRfp);
router.post("/add-vendors/:id", addVendorsToRfp);
router.post("/send-email/:id", sendRfpEmail);

export default router;