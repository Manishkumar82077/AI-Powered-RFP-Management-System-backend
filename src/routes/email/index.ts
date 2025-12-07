import { Router } from "express";
import handleInboundEmail from "../../controllers/email/handleInboundEmail";
import parseEmailDebug from "../../controllers/email/parseEmailDebug";

const router = Router();

router.post("/handle-inbound", handleInboundEmail);
router.post("/parse-debug", parseEmailDebug);

export default router;
