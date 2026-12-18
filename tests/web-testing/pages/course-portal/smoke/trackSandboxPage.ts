import { expect, type Locator, type Page } from '@playwright/test';
import { L } from '../../../fixtures/course-portal/smoke/smokeLabels';

export class TrackSandboxPage {
  readonly page: Page;
  readonly lessonTitle: Locator;
  readonly editor: Locator;
  readonly terminal: Locator;
  readonly progressLabel: Locator;
  readonly runTestsButton: Locator;
  readonly solutionButton: Locator;
  readonly applySolutionButton: Locator;
  readonly successOverlay: Locator;
  readonly successHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.lessonTitle = page.locator('#current-lesson-title');
    this.editor = page.locator('#editor-textarea');
    this.terminal = page.locator('#terminal-body');
    this.progressLabel = page.locator('#progress-label');
    this.runTestsButton = page.getByRole('button', { name: L.runTestsButton });
    this.solutionButton = page.getByRole('button', { name: L.solutionButton });
    this.applySolutionButton = page.getByRole('button', { name: L.applySolutionButton });
    this.successOverlay = page.locator('#lesson-overlay');
    this.successHeading = this.successOverlay.getByRole('heading', { name: L.lessonPassedHeading });
  }

  async expectLoaded(urlPattern: RegExp): Promise<void> {
    await expect(this.page).toHaveURL(urlPattern);
    await expect(this.lessonTitle).toBeVisible();
    await expect(this.editor).toBeVisible();
    await expect(this.editor).not.toHaveValue('');
  }

  async runCode(): Promise<void> {
    await this.runTestsButton.click();
  }

  async applySolution(): Promise<void> {
    await this.solutionButton.click();
    await expect(this.applySolutionButton).toBeVisible();
    await this.applySolutionButton.click();
  }

  async expectValidationFailed(): Promise<void> {
    await expect(this.terminal).toContainText(L.validationFailedText);
  }

  async expectValidationPassed(progressPattern: RegExp): Promise<void> {
    await expect(this.terminal).toContainText(L.validationPassedText);
    await expect(this.progressLabel).toHaveText(progressPattern);
    await expect(this.successHeading).toBeVisible();
  }
}
