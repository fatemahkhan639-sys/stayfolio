import Stripe from "stripe";
import { ENV } from "./_core/env";

let client: Stripe | null = null;

export function getStripe() {
  if (!ENV.stripeSecretKey) {
    throw new Error("Stripe is not configured.");
  }
  if (!client) {
    client = new Stripe(ENV.stripeSecretKey);
  }
  return client;
}
