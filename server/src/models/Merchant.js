import mongoose from "mongoose";

const merchantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    businessType: { type: String, trim: true },
    location: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Merchant", merchantSchema);
