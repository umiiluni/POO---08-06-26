import { Subscription } from "../Models/Subscription";

export interface ISubscriptionRepository {
  create(subscription: Subscription): Subscription;
  findById(id: string): Subscription | undefined;
  findByUserId(userId: string): Subscription[];
  findAll(): Subscription[];
  update(subscription: Subscription): Subscription;
}
