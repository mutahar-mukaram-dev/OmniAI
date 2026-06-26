import { createAdminClient } from "@insforge/sdk";

const baseUrl = process.env.INSFORGE_URL;
const serviceRoleKey = process.env.INSFORGE_SERVICE_ROLE_KEY;

if (!baseUrl || !serviceRoleKey) {
  throw new Error(
    "Missing InsForge server configuration. Set INSFORGE_URL and INSFORGE_SERVICE_ROLE_KEY."
  );
}

export const insforgeServerClient = createAdminClient({
  baseUrl,
  apiKey: serviceRoleKey,
});
