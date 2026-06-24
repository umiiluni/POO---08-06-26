export interface IPaymentProcessor {
  process(userId: string, amount: number): boolean;
}
