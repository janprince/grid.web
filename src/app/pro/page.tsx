import { Recruitment } from "@/components/recruitment";

export const metadata = {
  title: { absolute: "Home service jobs in Accra · Join GRID Pro" },
  alternates: { canonical: "/pro" },
  description:
    "Apply for cleaning, laundry, AC servicing or pest control and get verified in GRID Pro before bookings open in Accra.",
};

export default function ProPage() {
  return <Recruitment />;
}
