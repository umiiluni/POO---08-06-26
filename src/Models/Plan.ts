export abstract class Plan {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly billingCycle: "monthly" | "yearly",
    public readonly features: string[],
  ) {}

  public describe(): string {
    return `${this.name} (${this.billingCycle}) - USD ${this.price.toFixed(2)}`;
  }
}

export class FreePlan extends Plan {
  constructor() {
    super("plan-free", "Free", 0, "monthly", ["Acceso limitado", "Soporte comunitario"]);
  }
}

export class PremiumPlan extends Plan {
  constructor() {
    super("plan-premium", "Premium", 29.99, "monthly", [
      "Catalogo completo",
      "Facturacion automatica",
      "Soporte prioritario",
    ]);
  }
}

export class EnterprisePlan extends Plan {
  constructor() {
    super("plan-enterprise", "Enterprise", 99.99, "yearly", [
      "Acceso premium",
      "Multiusuario",
      "SLA dedicado",
    ]);
  }
}
