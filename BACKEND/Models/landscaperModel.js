import mongoose from "mongoose";

const landscaperSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
}, {
  timestamps: true
});

const landscaperModel = mongoose.model("Landscaper", landscaperSchema);
export default landscaperModel;
