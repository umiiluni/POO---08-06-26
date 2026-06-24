import { Invoice } from "../Models/Invoice";
import { Subscription } from "../Models/Subscription";
import { User } from "../Models/User";

type DatabaseCollections = {
  users: Map<string, User>;
  subscriptions: Map<string, Subscription>;
  invoices: Map<string, Invoice>;
};

export class DatabaseConnection {
  private static instance: DatabaseConnection;

  private readonly collections: DatabaseCollections = {
    users: new Map<string, User>(),
    subscriptions: new Map<string, Subscription>(),
    invoices: new Map<string, Invoice>(),
  };

  private constructor() {}

  public static getInstance(): DatabaseConnection {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }

    return DatabaseConnection.instance;
  }

  public getUsers(): Map<string, User> {
    return this.collections.users;
  }

  public getSubscriptions(): Map<string, Subscription> {
    return this.collections.subscriptions;
  }

  public getInvoices(): Map<string, Invoice> {
    return this.collections.invoices;
  }
}
