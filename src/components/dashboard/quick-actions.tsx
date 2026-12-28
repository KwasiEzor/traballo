"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { celebrate } from "@/components/shared/celebrate";
import { sendInvoiceReminderAction } from "@/app/dashboard/invoices/actions/send-reminder";
import { updateInvoiceStatus } from "@/app/dashboard/invoices/actions/update-status";
import { updateAppointmentStatus } from "@/app/dashboard/appointments/actions/update-status";

/**
 * One-tap actions shared by the home screen, the banners and the detail
 * pages. Anything that e-mails the client asks first.
 */

type Look = Pick<ButtonProps, "variant" | "size" | "className" | "disabled"> & {
  children?: React.ReactNode;
  /** Shown before the label while idle. */
  icon?: React.ReactNode;
};

const TOLD = " — client prévenu par e-mail.";

function useBusy(): [boolean, (job: () => Promise<void>) => Promise<void>] {
  const [busy, setBusy] = React.useState(false);
  const run = React.useCallback(async (job: () => Promise<void>) => {
    setBusy(true);
    try {
      await job();
    } finally {
      setBusy(false);
    }
  }, []);
  return [busy, run];
}

const spinner = <Loader2 className="size-4 animate-spin" />;

export function RemindInvoiceButton({
  invoice,
  children = "Relancer",
  icon,
  disabled,
  ...look
}: Look & {
  invoice: {
    id: string;
    invoiceNumber: string;
    clientName: string | null;
    clientEmail: string | null;
  };
}) {
  const router = useRouter();
  const [busy, run] = useBusy();
  const who = invoice.clientName ?? "ce client";

  const remind = () =>
    run(async () => {
      const res = await sendInvoiceReminderAction(invoice.id);
      if (!res.ok) {
        toast.error(res.error.message);
        return;
      }
      toast.success(`Relance envoyée à ${who}.`);
      router.refresh();
    });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button {...look} disabled={disabled || busy || !invoice.clientEmail}>
          {busy ? spinner : icon}
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Relancer {who}</DialogTitle>
          <DialogDescription>
            Un rappel de paiement pour la facture {invoice.invoiceNumber} sera
            envoyé à {invoice.clientEmail}, facture en pièce jointe. Une relance
            par jour au maximum.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Annuler</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={remind}>Envoyer la relance</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function MarkPaidButton({
  invoiceId,
  children = "Marquer payée",
  icon,
  disabled,
  ...look
}: Look & { invoiceId: string }) {
  const router = useRouter();
  const [busy, run] = useBusy();

  const paid = () =>
    run(async () => {
      const res = await updateInvoiceStatus(invoiceId, "paid");
      if ("error" in res && res.error) {
        toast.error(res.error);
        return;
      }
      celebrate("Facture marquée comme payée.");
      router.refresh();
    });

  return (
    <Button {...look} onClick={paid} disabled={disabled || busy}>
      {busy ? spinner : icon}
      {children}
    </Button>
  );
}

type AppointmentStatus = "confirmed" | "cancelled" | "completed";

function useSetAppointment(id: string) {
  const router = useRouter();
  const [busy, run] = useBusy();

  const set = (next: AppointmentStatus) =>
    run(async () => {
      const res = await updateAppointmentStatus(id, next);
      if ("error" in res) {
        toast.error(res.error);
        return;
      }
      const end = res.client === "sent" ? TOLD : ".";
      if (next === "confirmed") celebrate(`Rendez-vous confirmé${end}`);
      else if (next === "completed") celebrate("Rendez-vous marqué comme terminé.");
      else toast.success(`Rendez-vous annulé${end}`);
      if (res.client === "failed") {
        toast.error("Statut mis à jour, mais l'e-mail au client n'a pas pu partir.");
      }
      router.refresh();
    });

  return { busy, set };
}

export function SetAppointmentButton({
  id,
  to,
  children,
  icon,
  disabled,
  ...look
}: Look & { id: string; to: "confirmed" | "completed" }) {
  const { busy, set } = useSetAppointment(id);
  return (
    <Button {...look} onClick={() => set(to)} disabled={disabled || busy}>
      {busy ? spinner : icon}
      {children ?? (to === "confirmed" ? "Confirmer" : "Terminé")}
    </Button>
  );
}

export function CancelAppointmentButton({
  id,
  children = "Annuler",
  icon,
  disabled,
  ...look
}: Look & { id: string }) {
  const { busy, set } = useSetAppointment(id);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button {...look} disabled={disabled || busy}>
          {busy ? spinner : icon}
          {children}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Annuler ce rendez-vous ?</DialogTitle>
          <DialogDescription>
            S&apos;il a une adresse e-mail, le client est prévenu, avec vos
            excuses et une invitation à convenir d&apos;un autre créneau.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Garder</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive" onClick={() => set("cancelled")}>
              Annuler le rendez-vous
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
