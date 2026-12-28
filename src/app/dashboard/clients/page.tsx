import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { listClients } from "@/lib/dashboard/clients";
import { PageHeader } from "@/components/dashboard/page-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ClientList } from "@/components/dashboard/client-list";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Clients" };
export const dynamic = "force-dynamic";

export default async function ClientsPage() {
  const clients = await listClients();

  return (
    <>
      <PageHeader
        title="Clients"
        description={
          clients.length > 0
            ? `${clients.length} contact${clients.length > 1 ? "s" : ""} au carnet`
            : undefined
        }
        actions={
          <Button asChild>
            <Link href="/dashboard/clients/new">
              <Plus className="size-5" /> Nouveau client
            </Link>
          </Button>
        }
      />

      {clients.length === 0 ? (
        <EmptyState
          mascotPose="empty"
          title="Votre carnet est vide"
          description="Ajoutez vos clients une fois : leur adresse et leur numéro serviront aux factures, à l'agenda et à l'itinéraire."
          action={
            <Button asChild size="lg">
              <Link href="/dashboard/clients/new">Ajouter un client</Link>
            </Button>
          }
        />
      ) : (
        <ClientList clients={clients} />
      )}
    </>
  );
}
