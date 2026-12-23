import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    merchantId: { type: mongoose.Schema.Types.ObjectId, ref: "Merchant", required: true, index: true },
    billType: { type: String, trim: true },
    amount: { type: Number, required: true, min: 1 },
    dueDate: { type: Date, required: true },
    paidDate: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
