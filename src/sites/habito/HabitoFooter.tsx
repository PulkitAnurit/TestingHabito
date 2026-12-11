import { habitoSite } from "./data"
import styles from "./habito.module.css"

export default function HabitoFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerBottom}>
        <p>{habitoSite.copyright}</p>
        <span className={styles.footerSeparator} aria-hidden="true">•</span>
        <nav aria-label="HabitO Living footer">
          <span className={styles.footerLinks}>
            <a href="/privacy">Privacy Policy</a>
            <span aria-hidden="true">•</span>
            <a href="/terms">Terms &amp; Conditions</a>
          </span>
          <span className={styles.footerLinks}>
            <a href={habitoSite.demoUrl}>Contact</a>
            <span aria-hidden="true">•</span>
            <a href="https://www.anuritinnovation.com">Visit Anurit Innovation</a>
          </span>
        </nav>
      </div>
    </footer>
  )
}
