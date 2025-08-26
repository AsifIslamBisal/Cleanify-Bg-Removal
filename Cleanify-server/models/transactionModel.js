import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    tranId: { type: String, unique: true, index: true },
    clerkId: { type: String, required: true },
    planId: { type: String, required: true },
    amount: { type: Number, required: true },   // BDT
    credits: { type: Number, required: true },
    status: { type: String, enum: ["PENDING", "SUCCESS", "FAILED", "CANCELLED"], default: "PENDING" },
    gatewayPayload: { type: Object },           // raw response logs
  },
  { timestamps: true }
);

const transactionModel = mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);
export default transactionModel;
