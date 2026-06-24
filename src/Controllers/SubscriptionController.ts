import { PlanFactory, PlanType } from "../Factories/PlanFactory";
import { PaymentEvent } from "../Interfaces/IPaymentObserver";
import { Subscription } from "../Models/Subscription";
import { PaymentService } from "../Services/PaymentService";
import { SubscriptionService } from "../Services/SubscriptionService";

export class SubscriptionController {
  constructor(
    private readonly subscriptionService: SubscriptionService,
    private readonly paymentService: PaymentService,
  ) {}

  public subscribe(userId: string, planType: PlanType): Subscription {
    const plan = PlanFactory.createPlan(planType);
    return this.subscriptionService.subscribeUserToPlan(userId, plan);
  }

  public pay(subscriptionId: string): PaymentEvent {
    return this.paymentService.processPayment(subscriptionId);
  }
}
