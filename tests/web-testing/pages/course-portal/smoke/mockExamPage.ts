import { expect, type Locator, type Page } from '@playwright/test';
import { smokeData } from '../../../fixtures/course-portal/smoke/smokeData';
import { L } from '../../../fixtures/course-portal/smoke/smokeLabels';

export class MockExamPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly setupScreen: Locator;
  readonly runnerScreen: Locator;
  readonly resultsScreen: Locator;
  readonly defaultBankCount: Locator;
  readonly questionCountInput: Locator;
  readonly startExamButton: Locator;
  readonly submitExamButton: Locator;
  readonly progressLabel: Locator;
  readonly questionTask: Locator;
  readonly mcqChoicesContainer: Locator;
  readonly resultsSummary: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1, name: L.examHeading });
    this.setupScreen = page.locator('#exam-setup-screen');
    this.runnerScreen = page.locator('#exam-runner-screen');
    this.resultsScreen = page.locator('#exam-results-screen');
    this.defaultBankCount = page.locator('#mcq-bank-count-istqb-ctsec');
    this.questionCountInput = page.getByLabel(L.questionCountLabel);
    this.startExamButton = page.getByRole('button', { name: L.startExamButton });
    this.submitExamButton = page.getByRole('button', { name: L.submitExamButton });
    this.progressLabel = page.locator('#exam-progress-label');
    this.questionTask = page.locator('#exam-question-task');
    this.mcqChoicesContainer = page.locator('#exam-mcq-choices');
    this.resultsSummary = page.locator('#exam-results-summary');
  }

  async goto(): Promise<void> {
    await this.page.goto(smokeData.examUrl);
    await this.expectSetupVisible();
  }

  async expectSetupVisible(): Promise<void> {
    await expect(this.page).toHaveURL(/\/exam\/index\.html$/);
    await expect(this.heading).toBeVisible();
    await expect(this.setupScreen).toBeVisible();
    await expect(this.defaultBankCount).not.toHaveText('0');
  }

  async startMcqExam(questionCount: number): Promise<void> {
    await this.questionCountInput.fill(String(questionCount));
    await this.startExamButton.click();
    await expect(this.runnerScreen).toBeVisible();
    await expect(this.questionTask).not.toBeEmpty();
  }

  async answerCurrentMcqChoice(choiceValue: number): Promise<void> {
    const choiceInput = this.mcqChoicesContainer.locator(`input[name="mcq-choice"][value="${choiceValue}"]`);
    await expect(choiceInput).toBeVisible();
    await choiceInput.check();
    await expect(choiceInput).toBeChecked();
  }

  async expectQuestionAnswered(questionNumber: number): Promise<void> {
    const navDot = this.page
      .locator('#exam-question-nav')
      .getByRole('button', { name: String(questionNumber), exact: true });
    await expect(navDot).toHaveClass(/exam-nav-answered/);
  }

  async submitAndConfirm(scorePattern: RegExp): Promise<void> {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitExamButton.click();
    await expect(this.resultsScreen).toBeVisible();
    await expect(this.resultsSummary.locator('.exam-score-big')).toHaveText(scorePattern);
  }
}
