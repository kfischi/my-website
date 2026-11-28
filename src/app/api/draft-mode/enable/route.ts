import { defineEnableDraftMode } from "next-sanity/draft-mode";

import { sanityClient } from "@/lib/sanity.client";

// Enables draft mode from the Presentation tool after validating the preview
// URL secret. Requires SANITY_API_READ_TOKEN (set in the hosting env).
const token = process.env.SANITY_API_READ_TOKEN;

const handler = token
  ? defineEnableDraftMode({ client: sanityClient.withConfig({ token }) })
  : null;

export async function GET(request: Request): Promise<Response> {
  if (!handler) {
    return new Response(
      "Live preview is not configured. Set SANITY_API_READ_TOKEN to enable it.",
      { status: 401 },
    );
  }
  return handler.GET(request);
}
