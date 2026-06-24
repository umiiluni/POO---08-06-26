import { randomUUID } from "crypto";
import { Plan } from "../Models/Plan";
import { Subscription } from "../Models/Subscription";
import { IUserRepository } from "../Repositories/IUserRepository";
import { ISubscriptionRepository } from "../Repositories/ISubscriptionRepository";

export class SubscriptionService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly subscriptionRepository: ISubscriptionRepository,
  ) {}

  public subscribeUserToPlan(userId: string, plan: Plan): Subscription {
    const user = this.userRepository.findById(userId);

    if (!user) {
      throw new Error(`No se puede suscribir. Usuario no encontrado: ${userId}`);
    }

    const startDate = new Date();
    const nextBillingDate = new Date(startDate);

    if (plan.billingCycle === "monthly") {
      nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
    } else {
      nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
    }

    const subscription = new Subscription(
      randomUUID(),
      userId,
      plan.id,
      plan.name,
      plan.price,
      startDate,
      nextBillingDate,
    );

    return this.subscriptionRepository.create(subscription);
  }

  public getSubscriptionById(subscriptionId: string): Subscription {
    const subscription = this.subscriptionRepository.findById(subscriptionId);

    if (!subscription) {
      throw new Error(`Suscripcion no encontrada: ${subscriptionId}`);
    }

    return subscription;
  }
}
