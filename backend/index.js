const express = require("express");
const cors = require("cors");
const puppeteer = require("puppeteer");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/scrape", async (req, res) => {
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"]
    });
    const page = await browser.newPage();

    await page.goto("https://scrapeme.live/shop/", {
      waitUntil: "domcontentloaded"
    });

    // Extract product titles and links
    const results = await page.$$eval(".product", (products) =>
      products.map((product) => ({
        name: product.querySelector("h2").innerText,
        website: product.querySelector("a").href,
        contact: "N/A"
      }))
    );

    await browser.close();
    res.json(results.slice(0, 5)); // return only 5
  } catch (error) {
    console.error("Scrape failed:", error);
    res.status(500).json({ error: "Scraping failed" });
  }
});

app.listen(5000, () => {
  console.log("✅ Server started on port 5000");
});
