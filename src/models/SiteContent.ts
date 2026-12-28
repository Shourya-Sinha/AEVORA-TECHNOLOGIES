import mongoose, { Schema, Model } from "mongoose";

const SiteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "primary" },
    data: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const SiteContentModel: Model<{ key: string; data: unknown }> =
  mongoose.models.SiteContent ||
  mongoose.model<{ key: string; data: unknown }>("SiteContent", SiteContentSchema);
