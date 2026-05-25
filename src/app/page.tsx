import Link from "next/link";
import {
  CalendarCheck,
  Clock3,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import { PhysicianCard } from "@/components/physician-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { physicians } from "@/lib/physicians";

const highlights = [
  {
    icon: CalendarCheck,
    title: "Book in minutes",
    description:
      "Choose your physician, pick a time, and receive instant confirmation.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted providers",
    description:
      "Board-certified physicians across primary care and specialty medicine.",
  },
  {
    icon: Clock3,
    title: "Same-week visits",
    description:
      "Most patients secure an appointment within 48 hours.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-border/60 bg-gradient-to-b from-primary/10 via-background to-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-24">
          <div className="space-y-6">
            <Badge variant="secondary" className="rounded-full px-3 py-1">
              Online physician scheduling
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
                Book your next doctor visit without the phone tag.
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                CareBook connects you with experienced physicians for in-person
                and follow-up appointments. Transparent availability, secure
                booking, and confirmation in minutes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/book">Book an appointment</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#physicians">Browse physicians</Link>
              </Button>
            </div>
          </div>

          <Card className="border-primary/20 bg-card/80 shadow-lg shadow-primary/5">
            <CardHeader>
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Stethoscope className="size-5" />
              </div>
              <CardTitle>Why patients choose CareBook</CardTitle>
              <CardDescription>
                A simpler way to manage your healthcare appointments.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3">
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <Icon className="size-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{title}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="physicians" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 max-w-2xl space-y-3">
          <Badge variant="outline">Our physicians</Badge>
          <h2 className="text-3xl font-semibold tracking-tight">
            Find the right doctor for your needs
          </h2>
          <p className="text-muted-foreground">
            Browse our team and book directly with the specialist or primary care
            physician who fits your visit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {physicians.map((physician) => (
            <PhysicianCard key={physician.id} physician={physician} />
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-y border-border/60 bg-card/30 py-16 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 max-w-2xl space-y-3">
            <Badge variant="outline">How it works</Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Three steps to your appointment
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose a physician",
                description:
                  "Select from primary care and specialty providers based on your needs.",
              },
              {
                step: "02",
                title: "Pick date and time",
                description:
                  "View weekday availability and reserve a 30-minute appointment slot.",
              },
              {
                step: "03",
                title: "Confirm your visit",
                description:
                  "Share your contact details and receive a confirmation reference instantly.",
              },
            ].map((item) => (
              <Card key={item.step}>
                <CardHeader>
                  <p className="text-sm font-mono text-primary">{item.step}</p>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Card className="overflow-hidden border-primary/20 bg-gradient-to-r from-primary/10 via-card to-card">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold tracking-tight">
                Ready to schedule your visit?
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Appointments are available Monday through Friday. Book now and
                get your confirmation reference immediately.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/book">Book appointment</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
