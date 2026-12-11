import type { Metadata } from "next"
import HabitoLanding from "@/sites/habito/HabitoLanding"
import { habitoSite } from "@/sites/habito/data"

export const metadata: Metadata = {
  title: {
    absolute: "HabitO Living — Smarter Society Management",
  },
  description:
    "HabitO Living connects society administrators, security guards, and residents through clearer community operations and communication.",
  alternates: {
    canonical: habitoSite.origin,
  },
  openGraph: {
    title: "HabitO Living — Smarter Society Management",
    description:
      "A connected society management experience for administrators, guards, and residents.",
    url: habitoSite.origin,
    siteName: "HabitO Living",
    type: "website",
  },
}

export default function HabitoSitePage() {
  return <HabitoLanding />
}
