import { NotificationFactory } from "../Factories/NotificationFactory";
import { IPaymentObserver, PaymentEvent } from "../Interfaces/IPaymentObserver";
import { AccessControlService } from "../Services/AccessControlService";
import { MetricsService } from "../Services/MetricsService";

export class EmailNotificationObserver implements IPaymentObserver {
  public update(event: PaymentEvent): void {
    const notifier = NotificationFactory.createNotifier(event.user.notificationPreference);
    const target =
      event.user.notificationPreference === "email" ? event.user.email : event.user.phone;

    notifier.send(
      target,
      `Factura ${event.invoice.id} emitida por USD ${event.invoice.amount.toFixed(2)} para el plan ${event.subscription.planName}.`,
    );
  }
}

export class MetricsServiceObserver implements IPaymentObserver {
  constructor(private readonly metricsService: MetricsService) {}

  public update(event: PaymentEvent): void {
    this.metricsService.recordRevenue(event.invoice);
    const snapshot = this.metricsService.getSnapshot();

    console.log(
      `[Metrics] Ingresos acumulados: USD ${snapshot.totalRevenue.toFixed(2)} | Pagos: ${snapshot.processedPayments}`,
    );
  }
}

export class AccessControlObserver implements IPaymentObserver {
  constructor(private readonly accessControlService: AccessControlService) {}

  public update(event: PaymentEvent): void {
    this.accessControlService.grantPremiumAccess(event.user.id);
    console.log(`[Access] Acceso premium activado para ${event.user.name}`);
  }
}
