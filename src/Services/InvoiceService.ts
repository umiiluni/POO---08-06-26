import { randomUUID } from "crypto";
import { DatabaseConnection } from "../Config/DatabaseConnection";
import { Invoice } from "../Models/Invoice";
import { Subscription } from "../Models/Subscription";
import { User } from "../Models/User";

export class InvoiceService {
  private readonly invoices = DatabaseConnection.getInstance().getInvoices();

  public createInvoice(user: User, subscription: Subscription): Invoice {
    const invoice = new Invoice(
      randomUUID(),
      user.id,
      subscription.id,
      subscription.amount,
      new Date(),
      `Factura de ${subscription.planName} para ${user.name}`,
    );

    this.invoices.set(invoice.id, invoice);
    return invoice;
  }

  public getAllInvoices(): Invoice[] {
    return [...this.invoices.values()];
  }
}
