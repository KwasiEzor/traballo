import { eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { clients } from "@/db/schema";
import type { ClientRow } from "@/components/dashboard/client-list";

/** The signed-in artisan's address book, by name. */
export async function listClients(): Promise<ClientRow[]> {
  const { tenantId } = await requireAuth();
  const rows = await withTenant(tenantId, (tx) =>
    tx
      .select({
        id: clients.id,
        name: clients.name,
        email: clients.email,
        phone: clients.phone,
        address: clients.address,
      })
      .from(clients)
      .where(eq(clients.tenantId, tenantId))
  );
  // Sorted here: the database orders « Émile » after « Zoé ».
  return rows.sort((a, b) => a.name.localeCompare(b.name, "fr"));
}
