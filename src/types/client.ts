export interface Client {
  readonly _id: string;
  readonly name: string;
  readonly url: string | null;
  readonly logoUrl: string | null;
  readonly logoAlt: string;
  readonly order: number;
}
