import Link from "next/link";
import { Mail, MapPin, Phone, ReceiptText } from "lucide-react";
import { mapsUrl, telHref } from "@/lib/dashboard/agenda";
import { Button } from "@/components/ui/button";

/** Call, write, drive, bill: only what the contact card makes possible. */
export function ClientLinks({
  client,
  billing = true,
}: {
  client: { id: string; email: string | null; phone: string | null; address: string | null };
  billing?: boolean;
}) {
  const call = telHref(client.phone);
  const route = mapsUrl(client.address);

  return (
    <div className="flex flex-wrap gap-2.5">
      {call && (
        <Button asChild>
          <a href={call}>
            <Phone className="size-[18px]" /> {client.phone}
          </a>
        </Button>
      )}
      {client.email && (
        <Button asChild variant="secondary">
          <a href={`mailto:${client.email}`}>
            <Mail className="size-[18px]" /> Écrire
          </a>
        </Button>
      )}
      {route && (
        <Button asChild variant="secondary">
          <a href={route} target="_blank" rel="noopener noreferrer">
            <MapPin className="size-[18px]" /> Itinéraire
          </a>
        </Button>
      )}
      {billing && (
        <Button asChild variant="helmet">
          <Link href={`/dashboard/invoices/new?client=${client.id}`}>
            <ReceiptText className="size-[18px]" /> Facturer
          </Link>
        </Button>
      )}
    </div>
  );
}
