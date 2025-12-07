import { Request, Response } from "express";
import { getDB } from "../../db/mongoDb";
import { CreateVendorInput } from "../../models/Vendor";

const createVendor = async (req: Request, res: Response) => {
  try {
    const db = getDB();
    const vendorsCollection = db.collection("vendors");

    const newVendor: CreateVendorInput & { createdAt: Date } = {
      ...req.body,
      createdAt: new Date(),
    };

    const result = await vendorsCollection.insertOne(newVendor);

    return res.status(201).json({
      success: true,
      vendor: {
        id: result.insertedId,
        ...newVendor
      },
    });
  } catch (error) {
    console.error("🔥 Error creating vendor:", error);
    return res.status(500).json({ error: "Failed to create vendor" });
  }
};

export default createVendor;
