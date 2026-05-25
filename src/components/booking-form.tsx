"use client";

import { useActionState, useMemo, useState } from "react";
import { format } from "date-fns";
import {
  CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { bookAppointment, type BookAppointmentState } from "@/app/actions/book-appointment";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  formatAppointmentDate,
  isFutureDate,
  isWeekday,
  TIME_SLOTS,
} from "@/lib/booking";
import { physicians, type Physician } from "@/lib/physicians";
import { cn } from "@/lib/utils";

const initialState: BookAppointmentState = { status: "idle" };

const steps = ["Physician", "Date & time", "Your details"];

type BookingFormProps = {
  initialPhysicianId?: string;
};

export function BookingForm({ initialPhysicianId }: BookingFormProps) {
  const [state, formAction, isPending] = useActionState(
    bookAppointment,
    initialState,
  );
  const [step, setStep] = useState(0);
  const [physicianId, setPhysicianId] = useState(initialPhysicianId ?? "");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");

  const selectedPhysician = useMemo(
    () => physicians.find((physician) => physician.id === physicianId),
    [physicianId],
  );

  const dateValue = selectedDate ? format(selectedDate, "yyyy-MM-dd") : "";

  const fieldErrors =
    state.status === "error" ? state.fieldErrors : undefined;

  if (state.status === "success") {
    return <BookingConfirmation appointment={state.appointment} />;
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[240px_1fr]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-base">Booking steps</CardTitle>
          <CardDescription>Complete each step to confirm your visit.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {steps.map((label, index) => (
            <div key={label} className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-sm font-medium",
                  index === step
                    ? "bg-primary text-primary-foreground"
                    : index < step
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground",
                )}
              >
                {index + 1}
              </span>
              <span
                className={cn(
                  "text-sm",
                  index === step ? "font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{steps[step]}</CardTitle>
          <CardDescription>
            {step === 0 && "Choose the physician you'd like to see."}
            {step === 1 && "Pick a weekday and an available time slot."}
            {step === 2 && "Tell us how to reach you and why you're visiting."}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {state.status === "error" && (
            <Alert variant="destructive" className="mb-6">
              <AlertTitle>Unable to book appointment</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}

          <form action={formAction} className="space-y-6">
            <input type="hidden" name="physicianId" value={physicianId} />
            <input type="hidden" name="date" value={dateValue} />
            <input type="hidden" name="time" value={selectedTime} />

            {step === 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {physicians.map((physician) => (
                  <PhysicianOption
                    key={physician.id}
                    physician={physician}
                    selected={physicianId === physician.id}
                    onSelect={() => setPhysicianId(physician.id)}
                  />
                ))}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-6">
                {selectedPhysician && (
                  <div className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/30 p-4">
                    <Avatar className="size-10">
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {selectedPhysician.imageInitials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedPhysician.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedPhysician.specialty}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Appointment date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal sm:w-[280px]",
                          !selectedDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="size-4" />
                        {selectedDate
                          ? format(selectedDate, "PPP")
                          : "Select a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => !isWeekday(date) || !isFutureDate(date)}
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-3">
                  <Label>Available times</Label>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {TIME_SLOTS.map((slot) => (
                      <Button
                        key={slot}
                        type="button"
                        variant={selectedTime === slot ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedTime(slot)}
                      >
                        {slot}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="rounded-lg border border-border/60 bg-muted/30 p-4 text-sm">
                  <p className="font-medium">{selectedPhysician?.name}</p>
                  <p className="text-muted-foreground">
                    {selectedDate && dateValue
                      ? `${formatAppointmentDate(dateValue)} at ${selectedTime}`
                      : "Select date and time"}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="patientName">Full name</Label>
                    <Input
                      id="patientName"
                      name="patientName"
                      value={patientName}
                      onChange={(event) => setPatientName(event.target.value)}
                      placeholder="Jane Doe"
                      required
                    />
                    <FieldError errors={fieldErrors?.patientName} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="(555) 123-4567"
                      required
                    />
                    <FieldError errors={fieldErrors?.phone} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="jane@example.com"
                    required
                  />
                  <FieldError errors={fieldErrors?.email} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for visit</Label>
                  <Textarea
                    id="reason"
                    name="reason"
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                    placeholder="Describe your symptoms or the purpose of your visit..."
                    rows={4}
                    required
                  />
                  <FieldError errors={fieldErrors?.reason} />
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-4 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep((current) => Math.max(current - 1, 0))}
                disabled={step === 0 || isPending}
              >
                <ChevronLeft className="size-4" />
                Back
              </Button>

              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={() => setStep((current) => current + 1)}
                  disabled={!canContinue(step, physicianId, selectedDate, selectedTime)}
                >
                  Continue
                  <ChevronRight className="size-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isPending}>
                  {isPending ? "Booking..." : "Confirm appointment"}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function PhysicianOption({
  physician,
  selected,
  onSelect,
}: {
  physician: Physician;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "rounded-xl border p-4 text-left transition-colors",
        selected
          ? "border-primary bg-primary/5 ring-1 ring-primary/30"
          : "border-border/60 hover:border-primary/40 hover:bg-muted/30",
      )}
    >
      <div className="flex items-start gap-3">
        <Avatar className="size-10">
          <AvatarFallback className="bg-primary/10 text-primary">
            {physician.imageInitials}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2">
          <div>
            <p className="font-medium">{physician.name}</p>
            <p className="text-sm text-muted-foreground">{physician.credentials}</p>
          </div>
          <Badge variant="secondary">{physician.specialty}</Badge>
        </div>
      </div>
    </button>
  );
}

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="text-sm text-destructive">{errors[0]}</p>;
}

function canContinue(
  step: number,
  physicianId: string,
  selectedDate?: Date,
  selectedTime?: string,
) {
  if (step === 0) return Boolean(physicianId);
  if (step === 1) return Boolean(selectedDate && selectedTime);
  return true;
}

function BookingConfirmation({
  appointment,
}: {
  appointment: Extract<BookAppointmentState, { status: "success" }>["appointment"];
}) {
  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader className="items-center text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" />
        </div>
        <CardTitle className="text-2xl">Appointment confirmed</CardTitle>
        <CardDescription>
          A confirmation email will be sent to {appointment.email}.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border border-border/60 bg-muted/30 p-4 text-sm">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{appointment.reference}</Badge>
            <Badge variant="secondary">{appointment.specialty}</Badge>
          </div>
          <Separator className="my-4" />
          <dl className="grid gap-3 sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Physician</dt>
              <dd className="font-medium">{appointment.physicianName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Patient</dt>
              <dd className="font-medium">{appointment.patientName}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Date</dt>
              <dd className="font-medium">
                {formatAppointmentDate(appointment.date)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Time</dt>
              <dd className="font-medium">{appointment.time}</dd>
            </div>
          </dl>
        </div>
        <Button asChild className="w-full">
          <a href="/">Return home</a>
        </Button>
      </CardContent>
    </Card>
  );
}
