import { model as geminiModel } from "../lib/geminiClient";

export class AIService {
  /**
   * Extracts structured RFP data from a raw text message.
   * @param message The user's raw text input.
   * @returns A JSON object representing the RFP.
   */
  static async extractRfpJson(message: string) {
    const prompt = `
      Extract a valid JSON object from the user's input. Do not include any other text or markdown.
      The JSON object must conform to this structure:
      {
        "title": string,
        "budget": number,
        "deliveryDeadline": string (e.g., "YYYY-MM-DD"),
        "paymentTerms": string,
        "warranty": string,
        "items": [
          {
            "name": string,
            "quantity": number,
            "unitType": string,
            "specs": [
              { "key": string, "value": string | number | boolean }
            ]
          }
        ]
      }

      USER INPUT:
      ---
      ${message}
      ---
    `;
    const result = await geminiModel.generateContent(prompt);
    const aiOutput = result.response.text();
    return JSON.parse(aiOutput);
  }

  /**
   * Scores a vendor's proposal against the original RFP.
   * @param rfp The original RFP object, including line items.
   * @param proposal The vendor's proposal object.
   * @returns A JSON object with "aiScore" and "aiSummary".
   */
  static async scoreProposal(rfp: any, proposal: any) {
    const prompt = `
      Analyze the following Request for Proposal (RFP) and the submitted Vendor Proposal.
      Provide a concise summary of how well the proposal meets the RFP requirements and a numerical score from 1 to 100.
      (1 = Poor Match, 100 = Perfect Match).

      Return ONLY a valid JSON object with "aiScore" (number) and "aiSummary" (string) fields.

      **RFP Details:**
      Title: ${rfp.title}
      Budget: ${rfp.budget}
      Delivery Deadline: ${rfp.deliveryDeadline}
      Required Items:
      ${rfp.lineItems.map((item: any) => `- ${item.itemName} (Qty: ${item.quantity})`).join("\n")}

      **Vendor Proposal Details:**
      Total Price: ${proposal.totalPrice}
      Delivery Days: ${proposal.deliveryDays}
      Notes: ${proposal.notes || "No notes provided"}

      Based on this, evaluate the proposal and return the JSON object.
    `;
    const result = await geminiModel.generateContent(prompt);
    const aiOutput = result.response.text();
    return JSON.parse(aiOutput);
  }

  /**
   * Extracts structured proposal data from a raw email text.
   * @param emailText The raw text from a vendor's email.
   * @returns A JSON object with proposal details.
   */
  static async parseEmailForProposal(emailText: string) {
    const prompt = `
      From the following email text, extract the vendor's proposal details into a valid JSON object.
      The JSON should have these fields: "totalPrice" (number), "deliveryDays" (number), "paymentTerms" (string), "warranty" (string).

      **Email Text:**
      ---
      ${emailText}
      ---

      Respond with ONLY the valid JSON object.
    `;
    const result = await geminiModel.generateContent(prompt);
    const aiOutput = result.response.text();
    return JSON.parse(aiOutput);
  }
}
