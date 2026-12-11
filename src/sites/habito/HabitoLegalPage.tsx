import type { ReactNode } from "react"
import HabitoFooter from "./HabitoFooter"
import styles from "./habito.module.css"

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" })

export default function HabitoLegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string
  lastUpdated: string
  children: ReactNode
}) {
  return (
    <>
      <main className={styles.legal} id="habito-main" tabIndex={-1}>
        <h1>{title}</h1>
        <p className={styles.legalDate}>
          Last updated: <time dateTime={lastUpdated}>{dateFormat.format(new Date(lastUpdated))}</time>
        </p>
        <div className={styles.legalBody}>{children}</div>
      </main>
      <HabitoFooter />
    </>
  )
}
