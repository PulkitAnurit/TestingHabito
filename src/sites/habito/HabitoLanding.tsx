"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { preload } from "react-dom"
import HabitoFooter from "./HabitoFooter"
import HabitoIcon from "./HabitoIcon"
import {
  habitoFeatures,
  habitoRoles,
  habitoSite,
  type HabitoRoleId,
} from "./data"
import styles from "./habito.module.css"

const { demoUrl } = habitoSite

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div className={styles.sectionHeading}>
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}

function Hero() {
  preload("/habito/habito-hero.png", { as: "image", fetchPriority: "high" })

  return (
    <section className={styles.hero} id="top">
      <div className={styles.heroShell}>
        <div className={styles.heroContent}>
          <div className={styles.heroEyebrow}>
            Society management, thoughtfully connected
          </div>
          <h1>
            Smarter society management. <em>Simpler community living.</em>
          </h1>
          <div className={styles.heroSummary}>
            <p>
              HabitO Living brings society administrators, security guards, and
              residents into one connected experience for clearer operations,
              communication, and everyday services.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#features">
                Explore HabitO
              </a>
              <a className={styles.secondaryButton} href={demoUrl}>
                Request a demo
              </a>
            </div>
          </div>
          <div
            className={styles.heroTrust}
            aria-label="HabitO Living principles"
          >
            <span>
              <HabitoIcon name="check" />
              Role-focused experiences
            </span>
            <span>
              <HabitoIcon name="check" />
              Society-ready workflows
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const principles = [
    {
      icon: "resident" as const,
      label: "People first",
      copy: "Each experience is shaped around the needs of the person using it.",
    },
    {
      icon: "check" as const,
      label: "Clear by design",
      copy: "Focused actions and readable information make everyday tasks easier.",
    },
    {
      icon: "building" as const,
      label: "Built for societies",
      copy: "Modules can reflect the services and workflows configured for each community.",
    },
  ]

  return (
    <section className={styles.about} id="about">
      <div className={styles.aboutContent}>
        <span>About HabitO</span>
        <h2>Community operations should feel connected, not complicated.</h2>
        <p>
          HabitO Living is designed to simplify residential society operations,
          resident communication, visitor management, and administrative tasks.
          It creates a shared digital layer for the people who run, protect, and
          live in a community.
        </p>
        <div className={styles.principles}>
          {principles.map((principle) => (
            <article key={principle.label}>
              <i>
                <HabitoIcon name={principle.icon} />
              </i>
              <div>
                <h3>{principle.label}</h3>
                <p>{principle.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Image
        className={styles.illustration}
        src="/habito/habito-community.png"
        alt="A residential community connected to visitor, communication, and maintenance tools"
        width={1672}
        height={941}
        loading="lazy"
      />
    </section>
  )
}

function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.sectionShell}>
        <div className={styles.featureIntro}>
          <SectionHeading
            eyebrow="Platform capabilities"
            title="The essentials of community living, brought together."
            description="HabitO Living is organized around the workflows societies handle every day."
          />
          <Image
            className={styles.illustration}
            src="/habito/habito-features.png"
            alt="Society management, visitor access, resident services, and maintenance tools around a residential community"
            width={1672}
            height={941}
            loading="lazy"
          />
        </div>
        <div className={styles.featureGrid}>
          {habitoFeatures.map((feature) => (
            <article key={feature.title} className={styles.featureCard}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <i>
                <HabitoIcon name={feature.icon} />
              </i>
              <small>Availability varies by society</small>
            </article>
          ))}
        </div>
        <p className={styles.availabilityNote}>
          Capabilities shown reflect the available product brief. Confirm the
          modules and workflows enabled for your society during a product
          walkthrough.
        </p>
      </div>
    </section>
  )
}

function RoleTabs({
  selectedRole,
  setSelectedRole,
}: {
  selectedRole: HabitoRoleId
  setSelectedRole: (role: HabitoRoleId) => void
}) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  function moveFocus(index: number, direction: number) {
    const nextIndex =
      (index + direction + habitoRoles.length) % habitoRoles.length
    const nextRole = habitoRoles[nextIndex]
    setSelectedRole(nextRole.id)
    tabRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      className={styles.roleTabs}
      role="tablist"
      aria-label="HabitO user roles"
    >
      {habitoRoles.map((role, index) => (
        <button
          key={role.id}
          ref={(node) => {
            tabRefs.current[index] = node
          }}
          type="button"
          role="tab"
          id={`role-tab-${role.id}`}
          aria-selected={selectedRole === role.id}
          aria-controls={`role-panel-${role.id}`}
          tabIndex={selectedRole === role.id ? 0 : -1}
          onClick={() => setSelectedRole(role.id)}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault()
              moveFocus(index, 1)
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault()
              moveFocus(index, -1)
            }
          }}
        >
          <HabitoIcon name={role.icon} />
          {role.label}
        </button>
      ))}
    </div>
  )
}

function Roles() {
  const [selectedRole, setSelectedRole] = useState<HabitoRoleId>("admin")

  return (
    <section className={styles.roles} id="roles">
      <div className={styles.sectionShell}>
        <SectionHeading
          eyebrow="Built for every role"
          title="One platform. Three connected experiences."
          description="Purposeful views keep each person focused on the information and actions relevant to them."
        />
        <div className={styles.rolePanel}>
          <div>
            <RoleTabs
              selectedRole={selectedRole}
              setSelectedRole={setSelectedRole}
            />
            {habitoRoles.map((role) => (
              <div
                key={role.id}
                className={styles.roleCopy}
                role="tabpanel"
                id={`role-panel-${role.id}`}
                aria-labelledby={`role-tab-${role.id}`}
                hidden={selectedRole !== role.id}
                tabIndex={0}
              >
                <span>{role.eyebrow}</span>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <ul>
                  {role.capabilities.map((capability) => (
                    <li key={capability}>
                      <HabitoIcon name="check" />
                      {capability}
                    </li>
                  ))}
                </ul>
                <small>
                  Workflow availability depends on the modules configured for each
                  society.
                </small>
              </div>
            ))}
          </div>
          <Image
            className={styles.illustration}
            src="/habito/habito-roles.png"
            alt="Admin, Guard, and Resident dashboards connected to the same residential community"
            width={1672}
            height={941}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

function CallToAction() {
  return (
    <section className={styles.callout} aria-labelledby="habito-cta-title">
      <div>
        <span>Explore HabitO Living</span>
        <h2 id="habito-cta-title">
          Bring everyday society operations into one connected experience.
        </h2>
        <p>
          Talk with Anurit Innovation about your community, user roles, and the
          HabitO modules available for your rollout.
        </p>
      </div>
      <a href={demoUrl}>Request a demo</a>
    </section>
  )
}

export default function HabitoLanding() {
  return (
    <>
      <main id="habito-main" tabIndex={-1}>
        <Hero />
        <About />
        <Features />
        <Roles />
      </main>
      <div className={styles.closingScene}>
        <CallToAction />
        <HabitoFooter />
      </div>
    </>
  )
}
