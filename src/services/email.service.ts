import { Resend } from 'resend';
import { ObjectId } from 'mongodb';

// Define a basic interface for the inbound email payload.
// This is the ideal location for this type, as the EmailService is responsible for processing it.
// You should expand this to match the actual structure from your email provider (e.g., Mailgun, SendGrid).
export interface InboundEmailPayload {
  from: string;
  to: string;
  subject: string;
  'body-plain': string;
}

const resend = new Resend(process.env.RESEND_API_KEY);

// Define a type for the result of a single email send operation
interface EmailResult {
  success: boolean;
  data?: any;
  error?: any;
}

interface EmailOptions {
  to: string;
  from: string;
  subject: string;
  html: string;
}

// Define shapes for RFP and Vendor for better type safety
export interface RfpDocument {
  _id: ObjectId;
  title: string;
  description: string;
}

export interface VendorDocument {
  _id: ObjectId;
  email: string;
  name: string;
}

export class EmailService {
  static async parseVendorProposal(emailBody: InboundEmailPayload): Promise<{ proposalId: string }> {
    throw new Error("Method not implemented.");
  }
  static async send({ to, from, subject, html }: EmailOptions): Promise<EmailResult> {
    try {
      const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html,
      });

      if (error) {
        console.error('Error sending email:', error);
        return { success: false, error: error.message };
      }

      console.log('Email sent successfully:', data);
      return { success: true, data };
    } catch (error) {
      console.error('Error in sendEmail function:', error);
      return { success: false, error: (error as Error).message };
    }
  }

  static async sendRfpToVendors(rfp: RfpDocument, vendors: VendorDocument[]) {
    const emailPromises = vendors.map((vendor) => {
      const rfpLink = `${process.env.FRONTEND_URL}/rfp/${rfp._id}`;
      const emailHtml = `
        <h1>New Request for Proposal</h1>
        <p>A new RFP is available that matches your services.</p>
        <p><strong>Title:</strong> ${rfp.title}</p>
        <p><strong>Description:</strong> ${rfp.description}</p>
        <p>Please review the details and submit your proposal here:</p>
        <a href="${rfpLink}">View RFP Details</a>
      `;

      return this.send({
        to: vendor.email, // The 'to' address for the email
        from: "RFP System <onboarding@resend.dev>", // It's good practice to use a consistent 'from' address
        subject: `New RFP Available: ${rfp.title}`,
        html: emailHtml,
      });
    });

    const results = await Promise.all(emailPromises);

    const successfulSends = results.filter((r) => r.success).length;
    const failedSends = results.length - successfulSends;

    return {
      message: `Email sending process completed.`,
      successfulSends,
      failedSends,
    };
  }
}