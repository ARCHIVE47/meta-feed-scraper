const express = require('express');
const puppeteer = require('puppeteer');

const app = express();

app.get('/meta-feed', async (req, res) => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://wzstats.gg/?ref=AwesomeTechStack', { waitUntil: 'networkidle2' });

  const weapons = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('.weapon-name-selector')); // Update this selector
    return elements.map(el => el.textContent.trim());
  });

  await browser.close();
  res.json({ timestamp: new Date(), weapons });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`MetaFeed running on port ${PORT}`));
