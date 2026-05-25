export type Physician = {
  id: string;
  name: string;
  specialty: string;
  credentials: string;
  bio: string;
  imageInitials: string;
  nextAvailable: string;
  rating: number;
  reviewCount: number;
};

export const physicians: Physician[] = [
  {
    id: "dr-chen",
    name: "Dr. Sarah Chen",
    specialty: "Internal Medicine",
    credentials: "MD, FACP",
    bio: "Primary care physician focused on preventive health, chronic disease management, and annual wellness visits.",
    imageInitials: "SC",
    nextAvailable: "Tomorrow",
    rating: 4.9,
    reviewCount: 128,
  },
  {
    id: "dr-rodriguez",
    name: "Dr. James Rodriguez",
    specialty: "Cardiology",
    credentials: "MD, FACC",
    bio: "Specialist in heart health, hypertension, and cardiovascular risk assessment with a patient-first approach.",
    imageInitials: "JR",
    nextAvailable: "Wed, May 28",
    rating: 4.8,
    reviewCount: 94,
  },
  {
    id: "dr-watson",
    name: "Dr. Emily Watson",
    specialty: "Dermatology",
    credentials: "MD, FAAD",
    bio: "Treats skin conditions, performs screenings, and offers cosmetic dermatology consultations.",
    imageInitials: "EW",
    nextAvailable: "Tomorrow",
    rating: 4.9,
    reviewCount: 156,
  },
  {
    id: "dr-okonkwo",
    name: "Dr. Michael Okonkwo",
    specialty: "Pediatrics",
    credentials: "MD, FAAP",
    bio: "Caring for infants, children, and teens with emphasis on development, immunizations, and family wellness.",
    imageInitials: "MO",
    nextAvailable: "Thu, May 29",
    rating: 5.0,
    reviewCount: 87,
  },
];

export function getPhysician(id: string) {
  return physicians.find((physician) => physician.id === id);
}
