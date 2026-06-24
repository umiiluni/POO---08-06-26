export type SubscriptionStatus = "pending" | "active" | "expired";

export class Subscription {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly planId: string,
    public readonly planName: string,
    public readonly amount: number,
    public readonly startDate: Date,
    public nextBillingDate: Date,
    public status: SubscriptionStatus = "pending",
  ) {}
}
