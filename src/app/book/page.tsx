import { BookingForm } from "@/components/booking-form";
import { Badge } from "@/components/ui/badge";
import { getPhysician } from "@/lib/physicians";

type BookPageProps = {
  searchParams: Promise<{ physician?: string }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const { physician } = await searchParams;
  const initialPhysicianId = physician && getPhysician(physician) ? physician : undefined;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <div className="mb-8 max-w-2xl space-y-3">
        <Badge variant="outline">Appointment booking</Badge>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Schedule your physician visit
        </h1>
        <p className="text-muted-foreground">
          Complete the steps below to reserve your appointment. You&apos;ll receive
          a confirmation reference as soon as your booking is submitted.
        </p>
      </div>

      <BookingForm initialPhysicianId={initialPhysicianId} />
    </div>
  );
}
