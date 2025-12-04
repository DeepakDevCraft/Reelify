const express = require("express");
const { generateSlides } = require("../utils/generateSlides");
const { generateVideo } = require("../utils/generateVideo");
const router = express.Router();

router.post("/generate", async (req, res) => {
  try {
    const { title, explanation, code } = req.body;

    // console.log(title, explanation, code);

    // Step 1: Generate slides from text
    const slidePaths = await generateSlides(title, explanation, code);

    // Step 2: Convert slides to video
    const videoPath = await generateVideo(slidePaths);

    res.json({ success: true, videoUrl: videoPath });
  } catch (error) {
    console.error("Error generating video:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
