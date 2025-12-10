const ffmpeg = require("fluent-ffmpeg");
const fs = require("fs");
const path = require("path");

async function generateVideo(slidePaths) {
  return new Promise((resolve, reject) => {
    try {
      const outputDir = path.join(__dirname, "../public");

      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      const videoPath = path.join(outputDir, "output.mp4");

      console.log("Slides received:", slidePaths);

      const command = ffmpeg();

      slidePaths.forEach((slide) => {
        command.input(slide).inputOptions(["-loop 1"]);
      });

      const slideDuration = 5;
      const totalDuration = slideDuration * slidePaths.length;

      // Build filter inputs
      const filterInputs = slidePaths
        .map(
          (_, i) => `[${i}:v]scale=1080:1920,setsar=1:1,format=yuv420p[f${i}]`
        )
        .join("; ");

      const concatInputs = slidePaths.map((_, i) => `[f${i}]`).join("");

      const filterComplex = `${filterInputs}; ${concatInputs}concat=n=${slidePaths.length}:v=1:a=0[outv]`;

      command
        .complexFilter(filterComplex, ["outv"])
        .outputOptions([`-t ${totalDuration}`, "-r 30"])
        .on("start", (cmd) => console.log("FFmpeg started:\n", cmd))
        .on("progress", (p) => console.log("Progress:", p.percent + "%"))
        .on("end", () => {
          console.log("Video created:", videoPath);
          resolve(videoPath);
        })
        .on("error", (err) => {
          console.error("FFmpeg Error:", err);
          reject(err);
        })
        .save(videoPath);
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { generateVideo };
