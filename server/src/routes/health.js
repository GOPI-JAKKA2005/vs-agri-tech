export function getHealthPayload() {
  return {
    ok: true,
    service: "VS AGRI TECH API",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString()
  };
}
