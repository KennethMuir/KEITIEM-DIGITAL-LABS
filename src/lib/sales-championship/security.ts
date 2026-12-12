import "server-only";

const PRODUCTION_ORIGIN = "https://keitiemdigitallabs.com";
const WWW_PRODUCTION_ORIGIN = "https://www.keitiemdigitallabs.com";

const DEVELOPMENT_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:3001",
  "http://127.0.0.1:3001",
]);

export function isAllowedSalesOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");

  if (!origin || origin === "null") {
    return false;
  }

  try {
    const parsedOrigin = new URL(origin);

    if (parsedOrigin.origin !== origin) {
      return false;
    }

    if (process.env.NODE_ENV === "production") {
      return (
        parsedOrigin.origin === PRODUCTION_ORIGIN ||
        parsedOrigin.origin === WWW_PRODUCTION_ORIGIN
      );
    }

    return (
      parsedOrigin.origin === PRODUCTION_ORIGIN ||
      parsedOrigin.origin === WWW_PRODUCTION_ORIGIN ||
      DEVELOPMENT_ORIGINS.has(parsedOrigin.origin)
    );
  } catch {
    return false;
  }
}