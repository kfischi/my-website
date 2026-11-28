import { draftMode } from "next/headers";

/**
 * True when Next.js draft mode is active. Guarded so it is safe to call from
 * build-time contexts (generateStaticParams, sitemap) where there is no request.
 */
export async function isPreviewEnabled(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false;
  }
}
