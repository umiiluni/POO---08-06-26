import { IPaymentProcessor } from "../Interfaces/IPaymentProcessor";

export class CardPaymentProcessor implements IPaymentProcessor {
  public process(userId: string, amount: number): boolean {
    console.log(`Procesando pago con tarjeta para usuario ${userId} por USD ${amount.toFixed(2)}`);
    return amount >= 0;
  }
}
