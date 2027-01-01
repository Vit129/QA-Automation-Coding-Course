import { test, expect, type Locator } from '@playwright/test';
import { smokeData } from '../../../fixtures/course-portal/smoke/smokeData';
import { MockExamPage } from '../../../pages/course-portal/smoke/mockExamPage';
import { PortalPage } from '../../../pages/course-portal/smoke/portalPage';
import { TrackSandboxPage } from '../../../pages/course-portal/smoke/trackSandboxPage';

interface ContrastResult {
  ratio: number;
  fg: string;
  bg: string;
}

async function measureContrast(locator: Locator): Promise<ContrastResult> {
  return locator.evaluate((el) => {
    const parseColor = (raw: string): [number, number, number, number] | null => {
      const m = raw.match(/^rgba?\(([^)]+)\)/);
      if (!m) return null;
      const v = m[1].split(/[ ,/]+/).map(Number);
      return [v[0], v[1], v[2], v[3] ?? 1];
    };
    const over = (fg: number[], bg: number[]): [number, number, number, number] => [
      fg[0] * fg[3] + bg[0] * (1 - fg[3]),
      fg[1] * fg[3] + bg[1] * (1 - fg[3]),
      fg[2] * fg[3] + bg[2] * (1 - fg[3]),
      1,
    ];
    const lum = (c: number[]): number => {
      const [r, g, b] = c.slice(0, 3).map((v) => {
        const s = v / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const stack: [number, number, number, number][] = [];
    for (let node: Element | null = el; node; node = node.parentElement) {
      const c = parseColor(getComputedStyle(node).backgroundColor);
      if (c && c[3] > 0) {
        stack.push(c);
        if (c[3] === 1) break;
      }
    }
    let bg: [number, number, number, number] = [8, 11, 17, 1];
    for (const c of stack.reverse()) bg = over(c, bg);

    const fgRaw = parseColor(getComputedStyle(el).color);
    if (!fgRaw) throw new Error(`Could not parse color on ${el.tagName}`);
    const fg = over(fgRaw, bg);

    const l1 = lum(fg);
    const l2 = lum(bg);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const hex = (c: number[]) =>
      '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

    return { ratio: Number(ratio.toFixed(2)), fg: hex(fg), bg: hex(bg) };
  });
}

test.describe('@Critical [TS-0002] WCAG AA Contrast Checks', () => {
  test.beforeEach(async ({ page }) => {
    await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) => route.abort());
  });

  test('[TC-0003][FE-IT] Portal buttons, exam start button, and track muted text meet WCAG AA 4.5:1 @CoursePortal @Accessibility @Success', async ({ page }) => {
    const portal = new PortalPage(page);
    const exam = new MockExamPage(page);
    const sandbox = new TrackSandboxPage(page);

    // 1. Home page track buttons (.course-card .btn)
    await portal.goto();
    const buttons = page.locator('.course-card a.btn');
    const buttonCount = await buttons.count();
    expect(buttonCount).toBeGreaterThan(0);
    for (let i = 0; i < buttonCount; i++) {
      const btn = buttons.nth(i);
      const cls = await btn.getAttribute('class');
      const res = await measureContrast(btn);
      expect(res.ratio, `${cls} (${res.fg} on ${res.bg})`).toBeGreaterThanOrEqual(4.5);
    }

    // 2. Exam start button (#start-exam-btn)
    await exam.goto();
    const examBtnRes = await measureContrast(exam.startExamButton);
    expect(examBtnRes.ratio, `#start-exam-btn (${examBtnRes.fg} on ${examBtnRes.bg})`).toBeGreaterThanOrEqual(4.5);

    // 3. One track's muted terminal text (.terminal-line.text-muted)
    await page.goto('/Playwright/index.html');
    await sandbox.expectLoaded(smokeData.targetTrack.urlPattern);
    const mutedLine = sandbox.terminal.locator('.terminal-line.text-muted').first();
    await expect(mutedLine).toBeVisible();
    const mutedRes = await measureContrast(mutedLine);
    expect(mutedRes.ratio, `Playwright .terminal-line.text-muted (${mutedRes.fg} on ${mutedRes.bg})`).toBeGreaterThanOrEqual(4.5);
  });
});
