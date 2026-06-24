import { IPaymentObserver, PaymentEvent } from "../Interfaces/IPaymentObserver";
import { IPaymentProcessor } from "../Interfaces/IPaymentProcessor";
import { IUserRepository } from "../Repositories/IUserRepository";
import { ISubscriptionRepository } from "../Repositories/ISubscriptionRepository";
import { InvoiceService } from "./InvoiceService";

export class PaymentService {
  private readonly observers: IPaymentObserver[] = [];

  constructor(
    private readonly userRepository: IUserRepository,
    private readonly subscriptionRepository: ISubscriptionRepository,
    private readonly paymentProcessor: IPaymentProcessor,
    private readonly invoiceService: InvoiceService,
  ) {}

  public attach(observer: IPaymentObserver): void {
    this.observers.push(observer);
  }

  public detach(observer: IPaymentObserver): void {
    const index = this.observers.indexOf(observer);

    if (index >= 0) {
      this.observers.splice(index, 1);
    }
  }

  public processPayment(subscriptionId: string): PaymentEvent {
    const subscription = this.subscriptionRepository.findById(subscriptionId);

    if (!subscription) {
      throw new Error(`No se puede procesar el pago. Suscripcion no encontrada: ${subscriptionId}`);
    }

    const user = this.userRepository.findById(subscription.userId);

    if (!user) {
      throw new Error(`No se puede procesar el pago. Usuario no encontrado: ${subscription.userId}`);
    }

    const approved = this.paymentProcessor.process(user.id, subscription.amount);

    if (!approved) {
      throw new Error(`El pago fue rechazado para la suscripcion ${subscriptionId}`);
    }

    subscription.status = "active";
    this.subscriptionRepository.update(subscription);

    const invoice = this.invoiceService.createInvoice(user, subscription);
    const event: PaymentEvent = { user, subscription, invoice };
    this.notify(event);

    return event;
  }

  private notify(event: PaymentEvent): void {
    this.observers.forEach((observer) => observer.update(event));
  }
}
