import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { ObjectId } from "mongodb";
import { EmailService, RfpDocument, VendorDocument } from "../../services/email.service";

const sendRfpEmail = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { vendorIds } = req.body;

    if (!Array.isArray(vendorIds) || vendorIds.length === 0) {
      return res.status(400).json({ error: "vendorIds must be a non-empty array" });
    }

    const db = getDB();
    const rfpsCollection = db.collection<RfpDocument>("rfps");
    const vendorsCollection = db.collection<VendorDocument>("vendors");

    const rfp = await rfpsCollection.findOne({ _id: new ObjectId(id) as any });

    if (!rfp) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const vendorObjectIds = vendorIds.map((vendorId) => new ObjectId(vendorId));
    const vendors = await vendorsCollection.find({ _id: { $in: vendorObjectIds } }).toArray();

    const result = await EmailService.sendRfpToVendors(rfp, vendors);

    return res.status(200).json(result);
    
  } catch (error) {
    console.error("🔥 Error sending RFP email:", error);
    return res.status(500).json({ error: "Failed to send RFP email" });
  }
};

export default sendRfpEmail;
