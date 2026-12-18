import { test, expect } from '@playwright/test';
import { smokeData } from '../../../fixtures/course-portal/smoke/smokeData';
import { MockExamPage } from '../../../pages/course-portal/smoke/mockExamPage';
import { PortalPage } from '../../../pages/course-portal/smoke/portalPage';
import { TrackSandboxPage } from '../../../pages/course-portal/smoke/trackSandboxPage';

test.describe('@Critical [TS-0001] Course Portal E2E Smoke', () => {
  test.beforeEach(async ({ page }) => {
    // Abort external CDN/font/GitHub requests so window.onload fires deterministically offline and in CI.
    await page.route(/^https?:\/\/(?!127\.0\.0\.1|localhost)/, (route) => route.abort());
  });

  test('[TC-0001][FE-IT] Open track from portal and validate template fail then solution pass @CoursePortal @Critical @Success', async ({ page }) => {
    const portal = new PortalPage(page);
    const sandbox = new TrackSandboxPage(page);

    await portal.goto();
    await portal.openTrack(smokeData.targetTrack.cardId);
    await sandbox.expectLoaded(smokeData.targetTrack.urlPattern);

    await sandbox.runCode();
    await sandbox.expectValidationFailed();

    await sandbox.applySolution();
    await sandbox.runCode();
    await sandbox.expectValidationPassed(smokeData.targetTrack.expectedCompletedPrefix);
  });

  test('[TC-0002][FE-IT] Open mock exam from portal, answer 1 MCQ question, and submit @MockExam @Critical @Success', async ({ page }) => {
    const portal = new PortalPage(page);
    const exam = new MockExamPage(page);

    await portal.goto();
    await portal.openMockExam();
    await exam.expectSetupVisible();

    await exam.startMcqExam(smokeData.exam.questionCount);
    await expect(exam.progressLabel).toHaveText(smokeData.exam.progressPattern);

    await exam.answerCurrentMcqChoice(smokeData.exam.choiceValue);
    await exam.expectQuestionAnswered(smokeData.exam.firstQuestionNumber);

    await exam.submitAndConfirm(smokeData.exam.scorePattern);
  });
});
