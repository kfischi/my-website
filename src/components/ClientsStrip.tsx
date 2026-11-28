import type { Client } from "@/types/client";

function ClientMark({ client }: { readonly client: Client }) {
  const content = client.logoUrl ? (
    <img
      src={client.logoUrl}
      alt={client.logoAlt}
      className="h-7 w-auto object-contain opacity-60 transition-opacity duration-300 hover:opacity-100"
    />
  ) : (
    <span className="whitespace-nowrap font-serif text-lg font-semibold text-slatecool transition-colors duration-300 hover:text-ivory">
      {client.name}
    </span>
  );

  if (client.url) {
    return (
      <a href={client.url} target="_blank" rel="noopener noreferrer" aria-label={client.name}>
        {content}
      </a>
    );
  }
  return content;
}

export function ClientsStrip({ clients }: { readonly clients: readonly Client[] }) {
  if (clients.length === 0) {
    return null;
  }

  // Duplicate the list so the marquee loops seamlessly.
  const loop = [...clients, ...clients];

  return (
    <section className="border-y border-white/[0.06] py-10" aria-label="לקוחות">
      <p className="mb-6 text-center text-xs tracking-[0.2em] text-slatecool/70 uppercase">
        מותגים שכבר עובדים איתנו
      </p>
      <div
        className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        dir="ltr"
      >
        <div className="flex shrink-0 items-center gap-14 pe-14 animate-marquee">
          {loop.map((client, index) => (
            <ClientMark key={`${client._id}-${index}`} client={client} />
          ))}
        </div>
      </div>
    </section>
  );
}
