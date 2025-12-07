import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { RFPStatus, RFP } from "../../models";
import { AIService } from "../../services/ai.service";

const createRfpWithAI = async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const extracted = await AIService.extractRfpJson(message);

    const db = getDB();
    const rfpsCollection = db.collection("rfps");
    const rfpLineItemsCollection = db.collection("rfpLineItems");

    const newRfp: Omit<RFP, "_id" | "lineItems"> = {
      title: extracted.title ?? "New RFP",
      descriptionRaw: message,
      budget: extracted.budget ?? undefined,
      deliveryDeadline: extracted.deliveryDeadline ?? undefined,
      paymentTerms: extracted.paymentTerms ?? undefined,
      warranty: extracted.warranty ?? undefined,
      status: "draft" as RFPStatus,
      createdAt: new Date(),
    };

    const insertedRfp = await rfpsCollection.insertOne(newRfp);

    if (Array.isArray(extracted.items)) {
      const lineItems = extracted.items.map((item: any) => ({
        rfpId: insertedRfp.insertedId,
        itemName: item.name,
        quantity: item.quantity ?? 1,
        unitType: item.unitType ?? "unit",
        specs: item.specs ?? [],
      }));

      await rfpLineItemsCollection.insertMany(lineItems);
    }

    return res.status(201).json({
      success: true,
      message: "RFP created successfully",
      rfpId: insertedRfp.insertedId,
    });
  } catch (error) {
    console.error("🔥 Gemini RFP creation error:", error);
    return res.status(500).json({ error: "Failed to create RFP" });
  }
};

export default createRfpWithAI;
