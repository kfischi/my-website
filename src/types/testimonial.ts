export interface Testimonial {
  readonly _id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly projectSlug: string | null;
  readonly order: number;
}
