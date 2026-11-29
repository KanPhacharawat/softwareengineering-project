// Render build/report.html to build/d2-report.pdf with Chromium (Playwright); waits for the Mermaid diagrams.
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
    path: path.join(OUT, 'd2-report.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true,
    displayHeaderFooter: true, headerTemplate: '<span></span>',
    footerTemplate: '<div style="font-size:7pt;color:#71717a;width:100%;padding:0 14mm;display:flex;justify-content:space-between;font-family:Inter,sans-serif"><span>CPMS · Deliverable 2 · v0.3.0-rc.1 (8fd20e5) · revision cpms-00008-wlm</span><span>page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>',
  });
  await b.close();
})();
