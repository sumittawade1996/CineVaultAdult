
import type { Config, Context } from "@netlify/edge-functions";

export default async function handler(
  request: Request,
  context: Context
) {
  const country = context.geo?.country?.code;

  if (country === "IN") {
    return new Response(
      "Access is not available in your region.",
      {
        status: 403,
        headers: {
          "Content-Type": "text/plain",
          "Cache-Control": "no-store"
        }
      }
    );
  }

  return context.next();
}

export const config: Config = {
  path: "/*"
};
