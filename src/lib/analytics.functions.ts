import { createServerFn } from "@tanstack/react-start";

// GA4 measurement IDs are public by design; read at request time from the project secret.
export const getGaMeasurementId = createServerFn({ method: "GET" }).handler(() => {
  const id = (process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID ?? "").trim();
  return id.match(/G-[A-Z0-9]{4,}/i)?.[0] ?? null;
});
