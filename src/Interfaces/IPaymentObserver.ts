import { Invoice } from "../Models/Invoice";
import { Subscription } from "../Models/Subscription";
import { User } from "../Models/User";

export interface PaymentEvent {
  user: User;
  subscription: Subscription;
  invoice: Invoice;
}

export interface IPaymentObserver {
  update(event: PaymentEvent): void;
}
