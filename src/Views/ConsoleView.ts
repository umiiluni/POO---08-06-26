import { Invoice } from "../Models/Invoice";
import { Subscription } from "../Models/Subscription";
import { User } from "../Models/User";

export class ConsoleView {
  public renderHeader(title: string): void {
    console.log(`\n=== ${title} ===`);
  }

  public renderUser(user: User): void {
    console.log(
      `Usuario registrado: ${user.name} | Email: ${user.email} | Preferencia: ${user.notificationPreference}`,
    );
  }

  public renderSubscription(subscription: Subscription): void {
    console.log(
      `Suscripcion creada: ${subscription.planName} | Estado: ${subscription.status} | Proxima facturacion: ${subscription.nextBillingDate.toISOString()}`,
    );
  }

  public renderInvoice(invoice: Invoice): void {
    console.log(
      `Factura generada: ${invoice.id} | Monto: USD ${invoice.amount.toFixed(2)} | Fecha: ${invoice.issuedAt.toISOString()}`,
    );
  }

  public renderAccess(user: User): void {
    console.log(`Acceso premium actual: ${user.hasPremiumAccess ? "ACTIVO" : "INACTIVO"}`);
  }
}
