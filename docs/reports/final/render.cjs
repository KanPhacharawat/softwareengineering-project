// Render build/report.html to build/final-report.pdf with Chromium (Playwright); waits for the Mermaid diagrams.
const path = require('path');
const { chromium } = require('playwright');
const OUT = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(OUT, 'report.html'), { waitUntil: 'load' });
  await p.waitForFunction(() => document.body.dataset.ready, null, { timeout: 120000 });
  const state = await p.evaluate(() => document.body.dataset.ready);
  if (state !== '1') { console.error('mermaid', state); process.exit(1); }
  await p.pdf({
    path: path.join(OUT, 'final-report.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:7pt;color:#71717a;width:100%;padding:0 14mm;display:flex;justify-content:space-between;font-family:Inter,sans-serif"><span>CPMS · Final Delivery · v1.0.0 (8dbafcc) · revision cpms-00010-zxr</span><span>page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
  });
  await b.close();
})();
