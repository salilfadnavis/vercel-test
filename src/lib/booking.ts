import { z } from "zod";

import { physicians } from "@/lib/physicians";

export const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
] as const;

export const appointmentSchema = z.object({
  physicianId: z
    .string()
    .refine(
      (id) => physicians.some((physician) => physician.id === id),
      "Please select a physician.",
    ),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please select a valid date."),
  time: z.enum(TIME_SLOTS, { message: "Please select a time slot." }),
  patientName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[\d\s().+-]{10,20}$/,
      "Please enter a valid phone number.",
    ),
  reason: z
    .string()
    .trim()
    .min(10, "Please describe your reason for visit (at least 10 characters).")
    .max(500),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export type AppointmentConfirmation = AppointmentInput & {
  reference: string;
  physicianName: string;
  specialty: string;
};

export function formatAppointmentDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function isWeekday(date: Date) {
  const day = date.getDay();
  return day !== 0 && day !== 6;
}

export function isFutureDate(date: Date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
}

export function createReference() {
  const stamp = Date.now().toString(36).toUpperCase();
  return `APT-${stamp}`;
}
