// Xuất cv/CV_Vo_Ngoc_Diem.html ra assets/files/CV_Vo_Ngoc_Diem.pdf (A4, 1 trang).
// Chạy: node cv/build-pdf.js   (cần Playwright + Chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'CV_Vo_Ngoc_Diem.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: path.join(__dirname, '..', 'assets', 'files', 'CV_Vo_Ngoc_Diem.pdf'),
                   format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
})();
