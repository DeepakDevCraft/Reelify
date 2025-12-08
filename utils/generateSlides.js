const puppeteer = require("puppeteer");
const fs = require("fs");

async function generateSlides(title, explanation, code) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const slidePaths = [];

  const slides = [
    { text: title, filename: "slide1.png" },
    { text: explanation, filename: "slide2.png" },
    { text: code, filename: "slide3.png" },
  ];

  for (let slide of slides) {
    // console.log("this is my text", slide.text);
    await page.setContent(`
      <html>
        <body style="font-size: 40px; text-align: center; padding: 50px; background-color:black;color:white">
          <div>${slide.text}</div>
        </body>
      </html>
    `);
    await page.screenshot({ path: `backend/public/${slide.filename}` });
    slidePaths.push(`backend/public/${slide.filename}`);
  }

  await browser.close();
  return slidePaths;
}

module.exports = { generateSlides };
