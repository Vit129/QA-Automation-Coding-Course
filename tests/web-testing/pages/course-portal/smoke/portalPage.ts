import { expect, type Locator, type Page } from '@playwright/test';
import { smokeData } from '../../../fixtures/course-portal/smoke/smokeData';
import { L } from '../../../fixtures/course-portal/smoke/smokeLabels';

export class PortalPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly progressPanel: Locator;
  readonly mockExamLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { level: 1, name: L.portalHeading });
    this.progressPanel = page.locator('#progress-panel');
    this.mockExamLink = page.getByRole('link', { name: L.mockExamCta });
  }

  async goto(): Promise<void> {
    await this.page.goto(smokeData.portalUrl);
    await expect(this.heading).toBeVisible();
    await expect(this.progressPanel).toBeVisible();
  }

  async openTrack(cardId: string): Promise<void> {
    const trackCard = this.page.locator(`#${cardId}`);
    await expect(trackCard).toBeVisible();
    await trackCard.getByRole('link', { name: L.enterTrackButton }).click();
  }

  async openMockExam(): Promise<void> {
    await expect(this.mockExamLink).toBeVisible();
    await this.mockExamLink.click();
  }
}
