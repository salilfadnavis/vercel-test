"use server";

import {
  appointmentSchema,
  createReference,
  type AppointmentConfirmation,
} from "@/lib/booking";
import { getPhysician } from "@/lib/physicians";

export type BookAppointmentState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> }
  | { status: "success"; appointment: AppointmentConfirmation };

export async function bookAppointment(
  _prevState: BookAppointmentState,
  formData: FormData,
): Promise<BookAppointmentState> {
  const parsed = appointmentSchema.safeParse({
    physicianId: formData.get("physicianId"),
    date: formData.get("date"),
    time: formData.get("time"),
    patientName: formData.get("patientName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    reason: formData.get("reason"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the errors below and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  const physician = getPhysician(parsed.data.physicianId);

  if (!physician) {
    return {
      status: "error",
      message: "The selected physician is no longer available.",
    };
  }

  return {
    status: "success",
    appointment: {
      ...parsed.data,
      reference: createReference(),
      physicianName: physician.name,
      specialty: physician.specialty,
    },
  };
}
