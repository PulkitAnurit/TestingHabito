import type { Metadata } from "next"
import { company } from "@/data/company"
import HabitoLegalPage from "@/sites/habito/HabitoLegalPage"
import { habitoSite } from "@/sites/habito/data"

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | HabitO Living" },
  description: "How the HabitO Living website handles information from visits and inquiries.",
  alternates: { canonical: `${habitoSite.origin}/privacy` },
}

export default function PrivacyPolicy() {
  return (
    <HabitoLegalPage title="Privacy Policy" lastUpdated="2026-11-25">
      <p>
        This policy explains how Anurit Innovation handles information when you visit the HabitO
        Living website or send an inquiry about HabitO Living.
      </p>
      <section>
        <h2>Information you provide</h2>
        <p>
          The demo and contact links take you to the Anurit Innovation contact form. If you submit
          that form, you provide your name, email address, and message. We use that information to
          respond to your inquiry and arrange a demo if you request one.
        </p>
      </section>
      <section>
        <h2>Website operation</h2>
        <p>
          Services that deliver or protect the website may process technical information such as
          your IP address, browser details, and the pages you request. This information can help
          deliver pages, diagnose errors, and protect the website. Your browser also requests
          fonts from Figma when it displays the site.
        </p>
      </section>
      <section>
        <h2>Information handled through your society</h2>
        <p>
          This policy covers the public website. For questions about account, resident, or visitor
          information handled through your society&apos;s use of HabitO Living, contact your society
          administrator or Anurit Innovation.
        </p>
      </section>
      <section>
        <h2>Changes to this policy</h2>
        <p>We post updates on this page and show the revision date above.</p>
      </section>
      <section>
        <h2>Privacy questions and requests</h2>
        <p>
          Email <a href={`mailto:${company.email}`}>{company.email}</a> or use the{" "}
          <a href={habitoSite.demoUrl}>Anurit Innovation contact form</a> to ask how your information
          was handled or to submit a privacy request.
        </p>
      </section>
    </HabitoLegalPage>
  )
}
