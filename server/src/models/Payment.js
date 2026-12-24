import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    merchantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Merchant",
      required: true,
      index: true,
    },
    billType: { type: String, trim: true },
    amount: { type: Number, required: true, min: 1 },
    dueDate: { type: Date, required: true },
    paidDate: {
      type: Date,
      default: null,
      validate: {
        validator: (value) =>
          !value ||
          value.toISOString().slice(0, 10) <=
            new Date().toLocaleDateString("en-CA", {
              timeZone: "Asia/Kathmandu",
            }),
        message: "paidDate cannot be in the future",
      },
    },
  },
  { timestamps: true },
);

export default mongoose.model("Payment", paymentSchema);
