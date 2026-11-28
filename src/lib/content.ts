import { seedClients } from "@/data/seedClients";
import { seedTestimonials } from "@/data/seedTestimonials";
import type { Client } from "@/types/client";
import type { Testimonial } from "@/types/testimonial";

import { isPreviewEnabled } from "./preview";
import { getSanityClient } from "./sanity.client";

const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(order asc) {
  "_id": _id,
  quote,
  author,
  role,
  "projectSlug": project->slug.current,
  "order": coalesce(order, 0)
}`;

const CLIENTS_QUERY = `*[_type == "client"] | order(order asc) {
  "_id": _id,
  name,
  url,
  "logoUrl": logo.asset->url,
  "logoAlt": coalesce(logo.alt, name),
  "order": coalesce(order, 0)
}`;

interface RawTestimonial {
  _id?: string;
  quote?: string;
  author?: string;
  role?: string;
  projectSlug?: string | null;
  order?: number;
}

interface RawClient {
  _id?: string;
  name?: string;
  url?: string | null;
  logoUrl?: string | null;
  logoAlt?: string | null;
  order?: number;
}

export async function getTestimonials(): Promise<readonly Testimonial[]> {
  const client = getSanityClient(await isPreviewEnabled());
  if (!client) {
    return seedTestimonials;
  }
  try {
    const raw = await client.fetch<RawTestimonial[]>(TESTIMONIALS_QUERY);
    const items = raw
      .filter((item): item is RawTestimonial & { _id: string; quote: string } =>
        Boolean(item._id && item.quote),
      )
      .map<Testimonial>((item) => ({
        _id: item._id,
        quote: item.quote,
        author: item.author ?? "",
        role: item.role ?? "",
        projectSlug: typeof item.projectSlug === "string" ? item.projectSlug : null,
        order: typeof item.order === "number" ? item.order : 0,
      }));
    return items.length > 0 ? items : seedTestimonials;
  } catch {
    return seedTestimonials;
  }
}

export async function getClients(): Promise<readonly Client[]> {
  const client = getSanityClient(await isPreviewEnabled());
  if (!client) {
    return seedClients;
  }
  try {
    const raw = await client.fetch<RawClient[]>(CLIENTS_QUERY);
    const items = raw
      .filter((item): item is RawClient & { _id: string; name: string } =>
        Boolean(item._id && item.name),
      )
      .map<Client>((item) => ({
        _id: item._id,
        name: item.name,
        url: typeof item.url === "string" ? item.url : null,
        logoUrl: typeof item.logoUrl === "string" ? item.logoUrl : null,
        logoAlt: typeof item.logoAlt === "string" ? item.logoAlt : item.name,
        order: typeof item.order === "number" ? item.order : 0,
      }));
    return items.length > 0 ? items : seedClients;
  } catch {
    return seedClients;
  }
}
