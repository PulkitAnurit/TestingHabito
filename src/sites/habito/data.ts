export type HabitoIconName = "building" | "visitor" | "resident" | "shield" | "notice" | "support" | "check" | "clock" | "bell" | "home" | "menu" | "close"

export type HabitoRoleId = "admin" | "guard" | "resident"

export interface HabitoFeature {
  title: string
  description: string
  icon: HabitoIconName
}

export interface HabitoRole {
  id: HabitoRoleId
  label: string
  eyebrow: string
  title: string
  description: string
  icon: HabitoIconName
  capabilities: string[]
}

export const habitoNavigation = [
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "Roles", href: "/#roles" },
] as const

export const habitoSite = {
  origin: "https://www.habitoliving.anuritinnovation.com",
  logo: "/habito/Icon-192.png",
  demoUrl: "https://www.anuritinnovation.com/contact",
  copyright: "© 2026 Anurit Anirudh, all rights reserved.",
} as const

export const habitoFeatures: HabitoFeature[] = [
  {
    title: "Society management",
    description:
      "Keep resident records, staff coordination, and everyday society administration organized in one place.",
    icon: "building",
  },
  {
    title: "Visitor management",
    description:
      "Support visitor details, entry verification, and gate activity through connected resident and guard workflows.",
    icon: "visitor",
  },
  {
    title: "Resident services",
    description:
      "Give residents a clear place for society information, service requests, and relevant community updates.",
    icon: "resident",
  },
  {
    title: "Security & gate operations",
    description:
      "Help security teams manage verification, entry and exit activity, and day-to-day gate operations.",
    icon: "shield",
  },
  {
    title: "Notices & announcements",
    description:
      "Make important society communication easier to publish, find, and understand across user roles.",
    icon: "notice",
  },
  {
    title: "Maintenance & support",
    description:
      "Create a clearer path for submitting, following, and coordinating resident support workflows.",
    icon: "support",
  },
]

export const habitoRoles: HabitoRole[] = [
  {
    id: "admin",
    label: "Admin",
    eyebrow: "Society administration",
    title: "A clearer view of community operations.",
    description:
      "Designed to help society administrators coordinate residents, security staff, visitors, announcements, and operational workflows.",
    icon: "building",
    capabilities: [
      "Society administration",
      "Resident and security staff management",
      "Visitor and operational oversight",
      "Announcements and society workflows",
    ],
  },
  {
    id: "guard",
    label: "Guard",
    eyebrow: "Gate security",
    title: "Focused tools for confident gate operations.",
    description:
      "A role-specific experience for verifying visitors, recording entry and exit activity, and supporting resident entry requests where enabled.",
    icon: "shield",
    capabilities: [
      "Visitor entry and exit management",
      "Visitor verification",
      "Gate security operations",
      "Resident requests and notifications where supported",
    ],
  },
  {
    id: "resident",
    label: "Resident",
    eyebrow: "Everyday living",
    title: "Your society essentials, close at hand.",
    description:
      "A convenient experience for visitor information, announcements, residential services, requests, and notifications where supported.",
    icon: "home",
    capabilities: [
      "Visitor information",
      "Society announcements",
      "Residential services",
      "Requests and notifications where supported",
    ],
  },
]
