import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="font-semibold">CareBook Medical</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Book trusted physicians online. Same-week appointments, transparent
            scheduling, and confirmation in minutes.
          </p>
        </div>

        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Clinic hours</p>
          <p className="flex items-center gap-2">
            <Clock3 className="size-4" />
            Mon–Fri, 9:00 AM – 5:00 PM
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4" />
            1200 Wellness Ave, Suite 400
          </p>
        </div>

        <div className="space-y-3 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Contact</p>
          <p className="flex items-center gap-2">
            <Phone className="size-4" />
            (555) 014-2000
          </p>
          <p className="flex items-center gap-2">
            <Mail className="size-4" />
            appointments@carebook.health
          </p>
        </div>
      </div>
    </footer>
  );
}
