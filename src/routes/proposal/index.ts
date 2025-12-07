import { Router } from "express";
import getProposalsByRfp from "../../controllers/proposal/getProposalsByRfp";
import getProposalById from "../../controllers/proposal/getProposalById";
import scoreProposalWithAI from "../../controllers/proposal/scoreProposalWithAI";
import recommendVendor from "../../controllers/proposal/recommendVendor";

const router = Router();

router.get("/list-by-rfp/:rfpId", getProposalsByRfp);
router.get("/single/:id", getProposalById);
router.post("/score-with-ai/:id", scoreProposalWithAI);
router.get("/recommend-for-rfp/:rfpId", recommendVendor);

export default router;
