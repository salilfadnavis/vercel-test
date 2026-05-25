import Link from "next/link";
import { Star } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Physician } from "@/lib/physicians";

type PhysicianCardProps = {
  physician: Physician;
};

export function PhysicianCard({ physician }: PhysicianCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
                {physician.imageInitials}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{physician.name}</CardTitle>
              <CardDescription>{physician.credentials}</CardDescription>
            </div>
          </div>
          <Badge variant="secondary">{physician.specialty}</Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">{physician.bio}</p>
        <div className="flex items-center gap-2 text-sm">
          <Star className="size-4 fill-primary text-primary" />
          <span className="font-medium">{physician.rating.toFixed(1)}</span>
          <span className="text-muted-foreground">
            ({physician.reviewCount} reviews)
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Next available:{" "}
          <span className="font-medium text-foreground">
            {physician.nextAvailable}
          </span>
        </p>
      </CardContent>

      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/book?physician=${physician.id}`}>Book with {physician.name.split(" ")[1]}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
