import { Polar } from "@polar-sh/sdk";

// Initialize Polar client for Next.js
export const polar = new Polar({
  accessToken: process.env.POLAR_ACCESS_TOKEN || process.env.POLAS_ACCESS_TOKEN || "",
  server: "production", // Use production API endpoint https://api.polar.sh/v1/
});

// For backward compatibility
export const api = polar;
