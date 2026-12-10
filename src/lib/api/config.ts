/**
 * Where the separately hosted Flask backend lives.
 * Set VITE_API_BASE_URL (a public URL, never a secret) to switch every module
 * from demonstration data to the real backend. API keys stay on the Flask server.
 */
export function getApiBaseUrl(): string {
  const value: unknown = import.meta.env["VITE_API_BASE_URL"];
  return typeof value === "string" ? value.trim().replace(/\/+$/, "") : "";
}

export function isBackendConfigured(): boolean {
  return getApiBaseUrl() !== "";
}
