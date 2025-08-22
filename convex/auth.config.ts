// convex/auth.config.js (Correct)

export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN, // ✅ Correct variable with https://
      applicationID: "convex",
    },
  ],
};