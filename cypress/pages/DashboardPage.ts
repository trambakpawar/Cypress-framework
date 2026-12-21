import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  visit(): void {
    super.visit('/dashboard');
  }
}
