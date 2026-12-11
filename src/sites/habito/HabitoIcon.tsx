import type { SVGProps } from "react"
import type { HabitoIconName } from "./data"

interface HabitoIconProps extends SVGProps<SVGSVGElement> {
  name: HabitoIconName
}

export default function HabitoIcon({ name, ...props }: HabitoIconProps) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  }

  switch (name) {
    case "building":
      return (
        <svg {...shared}>
          <path d="M4 21V5.5L12 2l8 3.5V21M2 21h20M8 8h1m6 0h1M8 12h1m6 0h1M8 16h1m6 0h1m-4 5v-5" />
        </svg>
      )
    case "visitor":
      return (
        <svg {...shared}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-2a5.5 5.5 0 0 1 11 0v2m3-11v6m-3-3h6" />
        </svg>
      )
    case "resident":
      return (
        <svg {...shared}>
          <circle cx="12" cy="7" r="3.5" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
      )
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z" />
          <path d="m8.5 12 2.2 2.2 4.8-5" />
        </svg>
      )
    case "notice":
      return (
        <svg {...shared}>
          <path d="M4 13V9l12-5v14L4 13Zm0 0v5a2 2 0 0 0 4 0v-3.3M16 9a3 3 0 0 1 0 4" />
        </svg>
      )
    case "support":
      return (
        <svg {...shared}>
          <path d="M4 13a8 8 0 1 1 16 0v5a2 2 0 0 1-2 2h-3" />
          <path d="M4 13H2v4h4v-4H4Zm16 0h2v4h-4v-4h2ZM9 20h6" />
        </svg>
      )
    case "check":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.6 2.6L16.5 9" />
        </svg>
      )
    case "clock":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      )
    case "bell":
      return (
        <svg {...shared}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
        </svg>
      )
    case "home":
      return (
        <svg {...shared}>
          <path d="m3 11 9-8 9 8v10h-6v-6H9v6H3V11Z" />
        </svg>
      )
    case "menu":
      return (
        <svg {...shared}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
    case "close":
      return (
        <svg {...shared}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      )
  }
}
