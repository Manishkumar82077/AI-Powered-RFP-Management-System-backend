import { Request, Response } from "express";
import { EmailService, InboundEmailPayload } from "../../services/email.service";

const handleInboundEmail = async (req: Request, res: Response) => {
  try {
    const emailBody: InboundEmailPayload = req.body; // Assuming a webhook from Mailgun, SendGrid, etc.

    console.log("📬 Received inbound email webhook.");

    // Delegate the core logic to the dedicated EmailService
    const { proposalId } = await EmailService.parseVendorProposal(emailBody);

    // Webhook should typically return 2xx to the provider to acknowledge receipt.
    return res.status(200).json({
      success: true,
      message: "Email received and processing initiated.",
      proposalId,
    });

  } catch (error) {
    console.error("🔥 Error handling inbound email:", error);
    // Important to return a 500 status so the email provider might retry.
    return res.status(500).json({ error: "Failed to handle inbound email" });
  }
};

export default handleInboundEmail;
