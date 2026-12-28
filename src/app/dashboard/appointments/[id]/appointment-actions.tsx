"use client";

import { Check, X, CheckCheck } from "lucide-react";
import {
  CancelAppointmentButton,
  SetAppointmentButton,
} from "@/components/dashboard/quick-actions";

export function AppointmentActions({ id, status }: { id: string; status: string }) {
  if (status !== "pending" && status !== "confirmed") return null;

  return (
    <div className="flex flex-wrap gap-2">
      {status === "pending" && (
        <SetAppointmentButton id={id} to="confirmed" icon={<Check className="size-5" />} />
      )}
      <SetAppointmentButton
        id={id}
        to="completed"
        variant={status === "pending" ? "outline" : "success"}
        icon={<CheckCheck className="size-5" />}
      />
      <CancelAppointmentButton id={id} variant="outline" icon={<X className="size-5" />} />
    </div>
  );
}
