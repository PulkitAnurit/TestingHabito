"use client"

import { useEffect, useRef, useState } from "react"
import HabitoIcon from "./HabitoIcon"
import { habitoNavigation, habitoSite } from "./data"
import styles from "./habito.module.css"

export default function HabitoHeader() {
  const menuRef = useRef<HTMLDialogElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)")
    function closeOnDesktop() {
      if (desktop.matches) menuRef.current?.close()
    }

    desktop.addEventListener("change", closeOnDesktop)
    return () => desktop.removeEventListener("change", closeOnDesktop)
  }, [])

  function openMenu() {
    menuRef.current?.showModal()
    setMenuOpen(true)
  }

  function closeMenu() {
    menuRef.current?.close()
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerSurface}>
        <a className={styles.headerBrand} href="/#top" aria-label="HabitO Living home">
          HabitO Living
        </a>
        <nav className={styles.desktopNav} aria-label="HabitO Living">
          {habitoNavigation.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a className={styles.headerContact} href={habitoSite.demoUrl}>Request a demo</a>
        <button
          className={styles.openMenu}
          type="button"
          aria-label="Open menu"
          aria-controls="habito-mobile-menu"
          aria-expanded={menuOpen}
          onClick={openMenu}
        >
          <HabitoIcon name="menu" />
        </button>
      </div>
      <dialog
        id="habito-mobile-menu"
        className={styles.mobileMenu}
        ref={menuRef}
        aria-label="HabitO Living menu"
        onClose={() => setMenuOpen(false)}
        data-lenis-prevent
      >
        <div className={styles.menuContent}>
          <button className={styles.closeMenu} type="button" aria-label="Close menu" onClick={closeMenu}>
            <HabitoIcon name="close" />
          </button>
          <nav aria-label="HabitO Living mobile navigation">
            {habitoNavigation.map(({ href, label }) => (
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </nav>
          <div className={styles.menuContact}>
            <p>{habitoSite.copyright}</p>
            <a href={habitoSite.demoUrl} onClick={closeMenu}>Request a demo</a>
          </div>
        </div>
      </dialog>
    </header>
  )
}
