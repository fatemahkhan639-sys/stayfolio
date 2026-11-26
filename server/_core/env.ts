export const ENV = {
  cookieSecret: process.env.JWT_SECRET ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  appUrl: process.env.APP_URL ?? "http://localhost:3000",
};
