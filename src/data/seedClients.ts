import type { Client } from "@/types/client";

/** The real Multibrawn clients, shown as wordmarks in the "trusted by" strip. */
export const seedClients: readonly Client[] = [
  {
    _id: "client-ellahagitart",
    name: "חגית אלה ארגמן",
    url: "https://ellahagitart.co.il/he",
    logoUrl: null,
    logoAlt: "חגית אלה ארגמן",
    order: 1,
  },
  {
    _id: "client-liorerez",
    name: "ליאור-קלואי ארז",
    url: "https://liorerez-adv.co.il",
    logoUrl: null,
    logoAlt: "ליאור-קלואי ארז",
    order: 2,
  },
  {
    _id: "client-shusterman",
    name: "משק שוסטרמן",
    url: "https://meshek-shusterman.co.il",
    logoUrl: null,
    logoAlt: "משק שוסטרמן",
    order: 3,
  },
  {
    _id: "client-multilanding",
    name: "Multi Landing",
    url: "https://service-pro-web.netlify.app",
    logoUrl: null,
    logoAlt: "Multi Landing",
    order: 4,
  },
  {
    _id: "client-multibrawn",
    name: "Multibrawn",
    url: "https://multibrawn.co.il",
    logoUrl: null,
    logoAlt: "Multibrawn",
    order: 5,
  },
];
