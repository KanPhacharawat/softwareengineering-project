// FD-09 #131: records the screen clips of the demo video against the deployed app, one .webm per clip.
// The people on camera, the voice-over and the Cloud Run console clip (S01b) are recorded by the team.
//
// Run from the web/ folder (uses the Playwright already installed for the E2E tests):
//   $env:CPMS_PASSWORD = '<seed password, typed by a team member>'   # never commit or paste it anywhere
//   node demo-video/record-demo.mjs
// Optional env: CPMS_URL (default live URL), RUN_TAG (suffix for a retake, e.g. " (take 2)"),
// GRACE_MINUTES (default 4), SLOWMO (ms, default 120), HEADLESS=1, OUT_DIR (default demo-video/out).
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const BASE = (process.env.CPMS_URL ?? 'https://cpms-wpsgfzameq-as.a.run.app').replace(/\/$/, '');
const PASSWORD = process.env.CPMS_PASSWORD;
const OUT = path.resolve(process.env.OUT_DIR ?? 'demo-video/out');
const RUN = process.env.RUN_TAG ?? '';
const GRACE_MINUTES = Number(process.env.GRACE_MINUTES ?? 4);
const RELEASE_URL = 'https://github.com/KanPhacharawat/softwareengineering-project/releases/tag/v1.0.0';
const ALPHA = '00000000-0000-4000-8000-0000000000a1';
const GAMMA = '00000000-0000-4000-8000-0000000000c1';
const SUP = 'sup1@cpms.test';
const STU = 's1@cpms.test';
const VIEW = { width: 1280, height: 720 };
const LINK = 'https://github.com/KanPhacharawat/softwareengineering-project';

if (!PASSWORD) {
  console.error('Set CPMS_PASSWORD first (the seed password). It is only read from the environment.');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

const pad = (n) => String(n).padStart(2, '0');
// Value for <input type="datetime-local"> in Bangkok time (the contexts use Asia/Bangkok).
function bangkokLocal(date) {
  const d = new Date(date.getTime() + 7 * 3600 * 1000);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}
function tomorrowAt(hour) {
  const d = new Date(Date.now() + 7 * 3600 * 1000 + 24 * 3600 * 1000); // Bangkok "tomorrow"
  d.setUTCHours(hour - 7, 0, 0, 0);
  return d;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Visible cursor (Playwright videos do not draw the mouse) and a small clip label.
function overlayScript() {
  addEventListener('DOMContentLoaded', () => {
    const c = document.createElement('div');
    Object.assign(c.style, {
      position: 'fixed', left: '-50px', top: '-50px', width: '22px', height: '22px', borderRadius: '50%',
      background: 'rgba(239,68,68,.35)', border: '2px solid rgb(220,38,38)', zIndex: 2147483647,
      pointerEvents: 'none', transform: 'translate(-50%,-50%)',
    });
    document.body.appendChild(c);
    addEventListener('mousemove', (e) => { c.style.left = `${e.clientX}px`; c.style.top = `${e.clientY}px`; }, true);
    addEventListener('mousedown', () => { c.style.background = 'rgba(250,204,21,.85)'; }, true);
    addEventListener('mouseup', () => { c.style.background = 'rgba(239,68,68,.35)'; }, true);
  });
}

const browser = await chromium.launch({
  headless: process.env.HEADLESS === '1',
  slowMo: Number(process.env.SLOWMO ?? 120),
});
const ctxOptions = { viewport: VIEW, timezoneId: 'Asia/Bangkok', locale: 'en-US' };

async function loginState(email) {
  const ctx = await browser.newContext(ctxOptions);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/login`);
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 30000 });
  const state = await ctx.storageState();
  const request = ctx.request;
  return { state, request, ctx };
}

// One recorded browser per clip -> OUT/<name>.webm
async function clip(name, who, body) {
  const ctx = await browser.newContext({
    ...ctxOptions,
    storageState: who?.state,
    recordVideo: { dir: path.join(OUT, '.raw'), size: VIEW },
  });
  await ctx.addInitScript(overlayScript);
  const page = await ctx.newPage();
  const started = Date.now();
  try {
    await body(page);
    await sleep(1500); // tail handle for editing
  } finally {
    const video = page.video();
    await ctx.close();
    const file = path.join(OUT, `${name}.webm`);
    await video.saveAs(file);
    await video.delete();
    console.log(`saved ${file} (${((Date.now() - started) / 1000).toFixed(0)} s)`);
  }
}

// Human-like helpers
async function moveTo(page, locator) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  if (box) await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 18 });
}
async function click(page, locator) {
  await moveTo(page, locator);
  await locator.click();
}
async function type(page, locator, text) {
  await click(page, locator);
  await locator.fill('');
  await locator.pressSequentially(text, { delay: 28 });
}
async function setValue(page, locator, value) {
  await moveTo(page, locator);
  await locator.fill(value);
}
async function open(page, url) {
  await page.goto(url.startsWith('http') ? url : `${BASE}${url}`);
  await page.waitForLoadState('networkidle').catch(() => {});
  await sleep(800);
}
async function scrollSlow(page, dy, steps = 10) {
  for (let i = 0; i < steps; i++) {
    await page.mouse.wheel(0, dy / steps);
    await sleep(60);
  }
  await sleep(500);
}
// Shows the real HTTP response of a request made from the page with this user's session cookie.
async function showApi(page, calls) {
  const results = await page.evaluate(async (calls) => {
    const out = [];
    for (const c of calls) {
      const res = await fetch(c.url, {
        method: c.method,
        headers: c.body ? { 'Content-Type': 'application/json' } : undefined,
        body: c.body ? JSON.stringify(c.body) : undefined,
      });
      let text = await res.text();
      if (text.length > 160) text = `${text.slice(0, 160)}…`;
      out.push(`> ${c.method} ${c.url}\n< ${res.status} ${res.statusText}  ${text}`);
    }
    return out;
  }, calls);
  await page.evaluate((lines) => {
    const box = document.createElement('pre');
    box.textContent = `Backend response (this user's session)\n\n${lines.join('\n\n')}`;
    Object.assign(box.style, {
      position: 'fixed', left: '24px', right: '24px', bottom: '24px', margin: 0, padding: '18px 22px',
      background: 'rgba(15,23,42,.94)', color: '#e2e8f0', font: '17px/1.5 Consolas, monospace',
      borderRadius: '10px', zIndex: 2147483646, whiteSpace: 'pre-wrap', boxShadow: '0 10px 30px rgba(0,0,0,.4)',
    });
    document.body.appendChild(box);
  }, results);
  console.log(results.join('\n'));
  await sleep(6000);
}

// ---------- setup (not recorded) ----------
console.log(`Target ${BASE}, output ${OUT}`);
const sup = await loginState(SUP);
const stu = await loginState(STU);

async function api(who, method, url, data) {
  const res = await who.request.fetch(`${BASE}${url}`, { method, data });
  if (!res.ok()) throw new Error(`${method} ${url} -> ${res.status()} ${await res.text()}`);
  return res.json();
}

// Milestone for the BR-06 grace window clip: due a few minutes from now, submitted after it passes.
const graceDue = new Date(Math.ceil((Date.now() + GRACE_MINUTES * 60000) / 60000) * 60000);
const grace = (await api(sup, 'POST', `/api/teams/${ALPHA}/milestones`, {
  title: `Grace window demo${RUN}`,
  description: 'Due a few minutes after creation; submitted inside the 24 h grace window.',
  dueAt: graceDue.toISOString(),
})).milestone;
console.log(`Grace milestone ${grace.id} due ${graceDue.toISOString()}`);

// Rejection clip: a MISSED milestone (grace window over, no submission) -> 422; else a closed one -> 409.
const alphaMilestones = await api(stu, 'GET', `/api/teams/${ALPHA}/milestones`);
const list = alphaMilestones.milestones;
let reject = list.find((m) => m.status === 'MISSED' && !m.closedAt);
let rejectKind = '422 DEADLINE_PASSED';
if (!reject) {
  reject = (await api(sup, 'POST', `/api/teams/${ALPHA}/milestones`, {
    title: `Closed demo${RUN}`,
    description: 'Closed by the supervisor before any submission (BR-13).',
    dueAt: tomorrowAt(18).toISOString(),
  })).milestone;
  await api(sup, 'POST', `/api/milestones/${reject.id}/close`);
  rejectKind = '409 MILESTONE_CLOSED (fallback, no MISSED milestone found)';
}
console.log(`Rejection milestone "${reject.title}" ${reject.id}: expect ${rejectKind}`);
await sup.ctx.close();
await stu.ctx.close();

// ---------- recorded clips ----------
const title = `Final demo milestone${RUN}`;
let milestoneUrl;

if (process.env.SKIP_RELEASE !== '1') await clip('S01a-github-release', null, async (page) => {
  await open(page, RELEASE_URL);
  await sleep(2000);
  await scrollSlow(page, 300);
  await sleep(1500);
  await open(page, `${BASE}/login`);
  await sleep(2000);
});

await clip('S02-sup1-create-milestone', sup, async (page) => {
  await open(page, '/');
  await click(page, page.getByTestId('team-card').filter({ hasText: 'Alpha' }).first());
  await page.waitForURL(/\/teams\//);
  await sleep(1000);
  await type(page, page.getByLabel('Title'), title);
  await type(page, page.getByLabel('Description'), 'Final report and demo');
  await setValue(page, page.getByLabel('Due date'), bangkokLocal(tomorrowAt(18)));
  await click(page, page.getByRole('button', { name: 'Create milestone' }));
  const link = page.getByRole('link', { name: title }).first();
  await link.waitFor();
  await sleep(1200);
  await click(page, link);
  await page.waitForURL(/\/milestones\//);
  milestoneUrl = page.url();
  await sleep(1500);
});
const msPath = new URL(milestoneUrl).pathname;

await clip('S03-s1-submit', stu, async (page) => {
  await open(page, '/');
  await click(page, page.getByTestId('team-card').filter({ hasText: 'Alpha' }).first());
  await page.waitForURL(/\/teams\//);
  await sleep(800);
  await click(page, page.getByRole('link', { name: title }).first());
  await page.waitForURL(/\/milestones\//);
  await sleep(800);
  await type(page, page.getByLabel('Title'), 'Final report draft');
  await type(page, page.getByLabel('Deliverable link'), LINK);
  await click(page, page.getByRole('button', { name: 'Submit' }));
  await page.getByRole('region', { name: 'History' }).getByText('Version 1').waitFor();
  await sleep(1500);
});

await clip('S04-sup1-feedback', sup, async (page) => {
  await open(page, msPath);
  await type(page, page.getByLabel('Feedback'), 'Good structure. Please add the test results section.');
  await click(page, page.getByRole('button', { name: 'Save feedback' }));
  await page.getByText('Good structure. Please add the test results section.').first().waitFor();
  await sleep(1500);
});

await clip('S05-s1-sees-feedback-locked', stu, async (page) => {
  await open(page, msPath);
  await moveTo(page, page.getByText('Locked after feedback').first());
  await sleep(2500);
  await moveTo(page, page.getByText('Good structure. Please add the test results section.').first());
  await sleep(2000);
});

await clip('S06-sup1-request-revision', sup, async (page) => {
  await open(page, msPath);
  await type(page, page.getByLabel('Reason'), 'Add the test results section.');
  await setValue(page, page.getByLabel('Revision due'), bangkokLocal(tomorrowAt(12)));
  await click(page, page.getByRole('button', { name: 'Request revision' }));
  await page.getByRole('region', { name: 'History' }).getByText(/Revision requested by Supervisor One/).waitFor();
  await sleep(1500);
});

await clip('S07-s1-resubmit-history', stu, async (page) => {
  await open(page, msPath);
  await sleep(800);
  await type(page, page.getByLabel('Title'), 'Final report v2');
  await click(page, page.getByRole('button', { name: 'Resubmit' }));
  const history = page.getByRole('region', { name: 'History' });
  await history.getByText('Version 2').waitFor();
  await sleep(800);
  await moveTo(page, history.getByText('Version 1'));
  await sleep(1500);
  await moveTo(page, history.getByText('Version 2'));
  await sleep(1500);
});

await clip('S08-sup1-feedback-v2-grade', sup, async (page) => {
  await open(page, msPath);
  await type(page, page.getByLabel('Feedback'), 'Test results added. Well done.');
  await click(page, page.getByRole('button', { name: 'Save feedback' }));
  await page.getByText('Test results added. Well done.').first().waitFor();
  await sleep(800);
  await type(page, page.getByLabel('Score (0–100)'), '88');
  await click(page, page.getByRole('button', { name: 'Save grade' }));
  await page.getByText(/Grade: 88 \/ 100/).first().waitFor();
  await moveTo(page, page.getByText(/Grade: 88 \/ 100/).first());
  await sleep(2000);
});

await clip('S09-s1-progress-board', stu, async (page) => {
  await open(page, `/teams/${ALPHA}`);
  await click(page, page.getByRole('link', { name: 'Progress board' }).first());
  await page.waitForURL(/\/board/);
  await page.waitForLoadState('networkidle').catch(() => {});
  await sleep(1500);
  const card = page.getByText(title, { exact: true }).first();
  if (await card.count()) await moveTo(page, card);
  await sleep(2000);
  await scrollSlow(page, 400);
  await sleep(1000);
});

await clip('S10-sup1-report', sup, async (page) => {
  await open(page, '/');
  await click(page, page.getByRole('link', { name: 'Reports' }).first());
  await page.waitForURL(/\/reports/);
  await page.waitForLoadState('networkidle').catch(() => {});
  await sleep(1500);
  const row = page.getByRole('row').filter({ hasText: 'Alpha' }).first();
  if (await row.count()) await moveTo(page, row);
  await sleep(3000);
});

await clip('S11-s1-grace-window-late', stu, async (page) => {
  const wait = graceDue.getTime() + 5000 - Date.now();
  if (wait > 0) {
    console.log(`Waiting ${Math.ceil(wait / 1000)} s for the grace milestone due time to pass...`);
    await sleep(wait);
  }
  await open(page, `/milestones/${grace.id}`);
  await sleep(1500);
  await type(page, page.getByLabel('Title'), 'Late but in grace');
  await type(page, page.getByLabel('Deliverable link'), LINK);
  await click(page, page.getByRole('button', { name: 'Submit' }));
  const late = page.getByText(/Submitted late at/).first();
  await late.waitFor();
  await moveTo(page, late);
  await sleep(3000);
});

await clip('S12-s1-rule-rejection', stu, async (page) => {
  await open(page, `/milestones/${reject.id}`);
  await sleep(2500);
  await showApi(page, [
    { method: 'POST', url: `/api/milestones/${reject.id}/submission`, body: { title: 'Try after the deadline', description: '', link: LINK } },
  ]);
});

await clip('S13-s1-forbidden-403-404', stu, async (page) => {
  await open(page, '/reports');
  await sleep(2500);
  await showApi(page, [
    { method: 'GET', url: '/api/reports/supervisor-summary' },
    { method: 'GET', url: `/api/teams/${GAMMA}/board` },
  ]);
});

await clip('S14-s1-relogin-persisted', stu, async (page) => {
  await open(page, '/');
  await click(page, page.getByRole('button', { name: 'Log out' }));
  await page.waitForURL(/\/login/);
  await sleep(800);
  await type(page, page.getByLabel('Email'), STU);
  await click(page, page.getByLabel('Password'));
  await page.getByLabel('Password').fill(PASSWORD); // masked field
  await click(page, page.getByRole('button', { name: 'Log in' }));
  await page.waitForURL((u) => !u.pathname.startsWith('/login'));
  await sleep(800);
  await open(page, msPath);
  await moveTo(page, page.getByText(/Grade: 88 \/ 100/).first());
  await sleep(1500);
  const history = page.getByRole('region', { name: 'History' });
  await moveTo(page, history.getByText('Version 1'));
  await sleep(1200);
  await moveTo(page, history.getByText('Version 2'));
  await sleep(1500);
});

await browser.close();
fs.rmSync(path.join(OUT, '.raw'), { recursive: true, force: true });
console.log(`\nDone. Milestone used: ${milestoneUrl}\nRejection clip expected ${rejectKind}.`);
