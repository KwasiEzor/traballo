import { asc, eq } from "drizzle-orm";
import { requireAuth } from "@/lib/auth";
import { withTenant } from "@/lib/db/tenant";
import { clients } from "@/db/schema";
import type { ClientRow } from "@/components/dashboard/client-list";

/** The signed-in artisan's address book, by name. */
export async function listClients(): Promise<ClientRow[]> {
  const { tenantId } = await requireAuth();
  return withTenant(tenantId, (tx) =>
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
      .orderBy(asc(clients.name))
  );
}
