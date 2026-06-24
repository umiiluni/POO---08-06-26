import { EnterprisePlan, FreePlan, Plan, PremiumPlan } from "../Models/Plan";

export type PlanType = "free" | "premium" | "enterprise";

export abstract class PlanFactory {
  public static createPlan(type: PlanType): Plan {
    switch (type) {
      case "free":
        return new FreePlan();
      case "premium":
        return new PremiumPlan();
      case "enterprise":
        return new EnterprisePlan();
      default:
        throw new Error(`Plan no soportado: ${String(type)}`);
    }
  }
}
