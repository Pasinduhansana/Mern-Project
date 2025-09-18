import landscaperModel from "../Models/landscaperModel.js";

// Get all landscapers
export async function getAllLandscapers(req, res) {
  try {
    const landscapers = await landscaperModel.find().sort({ createdAt: -1 });
    res.status(200).json(landscapers);
  } catch (error) {
    console.error("Error fetching landscapers:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Create new landscaper
export async function createLandscaper(req, res) {
  try {
    const { name } = req.body;
    const newLandscaper = new landscaperModel({ name });
    await newLandscaper.save();
    res.status(201).json({ message: "Landscaper created successfully" });
  } catch (error) {
    console.error("Error creating landscaper:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}
