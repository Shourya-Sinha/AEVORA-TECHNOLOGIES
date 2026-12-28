import mongoose, { Schema, Model } from "mongoose";
import { EnquiryItem } from "@/lib/types";

const EnquirySchema = new Schema<EnquiryItem>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String, default: "" },
    phone: { type: String, default: "" },
    service: { type: String, required: true },
    message: { type: String, default: "" },
    status: { type: String, enum: ["new", "reviewed", "contacted"], default: "new" },
    createdAt: { type: String, required: true },
  },
  { timestamps: false }
);

export const EnquiryModel: Model<EnquiryItem> =
  mongoose.models.Enquiry || mongoose.model<EnquiryItem>("Enquiry", EnquirySchema);
