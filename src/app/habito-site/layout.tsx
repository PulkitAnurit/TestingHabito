import type { Metadata } from "next"
import type { ReactNode } from "react"
import HabitoHeader from "@/sites/habito/HabitoHeader"
import { habitoSite } from "@/sites/habito/data"
import styles from "@/sites/habito/habito.module.css"

export const metadata: Metadata = {
  icons: {
    icon: { url: habitoSite.logo, type: "image/png", sizes: "192x192" },
    apple: { url: habitoSite.logo, sizes: "192x192" },
  },
}

export default function HabitoLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <a className={styles.skipLink} href="#habito-main">Skip to content</a>
      <HabitoHeader />
      {children}
    </div>
  )
}
