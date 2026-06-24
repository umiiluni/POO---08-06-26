import { DatabaseConnection } from "../Config/DatabaseConnection";
import { Subscription } from "../Models/Subscription";
import { ISubscriptionRepository } from "./ISubscriptionRepository";

export class InMemorySubscriptionRepository implements ISubscriptionRepository {
  private readonly subscriptions = DatabaseConnection.getInstance().getSubscriptions();

  public create(subscription: Subscription): Subscription {
    this.subscriptions.set(subscription.id, subscription);
    return subscription;
  }

  public findById(id: string): Subscription | undefined {
    return this.subscriptions.get(id);
  }

  public findByUserId(userId: string): Subscription[] {
    return [...this.subscriptions.values()].filter(
      (subscription) => subscription.userId === userId,
    );
  }

  public findAll(): Subscription[] {
    return [...this.subscriptions.values()];
  }

  public update(subscription: Subscription): Subscription {
    this.subscriptions.set(subscription.id, subscription);
    return subscription;
  }
}
