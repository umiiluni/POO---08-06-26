export class Invoice {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly subscriptionId: string,
    public readonly amount: number,
    public readonly issuedAt: Date,
    public readonly description: string,
  ) {}
}
