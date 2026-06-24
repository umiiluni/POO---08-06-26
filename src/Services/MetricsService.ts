import { Invoice } from "../Models/Invoice";

export class MetricsService {
  private totalRevenue = 0;
  private processedPayments = 0;

  public recordRevenue(invoice: Invoice): void {
    this.totalRevenue += invoice.amount;
    this.processedPayments += 1;
  }

  public getSnapshot(): { totalRevenue: number; processedPayments: number } {
    return {
      totalRevenue: this.totalRevenue,
      processedPayments: this.processedPayments,
    };
  }
}
