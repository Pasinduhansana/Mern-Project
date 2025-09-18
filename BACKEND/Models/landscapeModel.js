import mongoose from "mongoose";

// Schema for a Landscape Project
const landscapeSchema = new mongoose.Schema(
  {
    name: { type: String, 
            required: true },
    description: { type: String },
    customerId: { type: mongoose.Schema.Types.ObjectId, 
            ref: "Customer", required: true },
    landscaperId: { type: mongoose.Schema.Types.ObjectId, 
            ref: "Landscaper", required: true },
    status: { type: String, 
            enum: ["Pending", "In Progress", "Completed"], default: "Pending" },
  },
  { timestamps: true }
);

const landscapeModel = mongoose.model("Landscape", landscapeSchema);
export default landscapeModel;
