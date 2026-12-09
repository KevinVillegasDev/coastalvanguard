import type { Metadata } from "next";
import { homeBody } from "@/content/home-body";
import "@/styles/home.css";

const TITLE = "Coastal Vanguard | Custom software for clinics, sales and service teams";
const DESCRIPTION =
  "Custom software for the rules your business runs on: portals, approvals, pricing, payouts and connected tools. Clinic systems designed around HIPAA safeguards.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/" },
};

// Facts stated on the site only. No ratings or reviews.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Coastal Vanguard",
  url: "https://www.coastalvanguard.com/",
  logo: "https://www.coastalvanguard.com/logo-ink.png",
  email: "info@coastalvanguard.com",
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "Los Angeles", addressRegion: "CA", addressCountry: "US" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: homeBody }} />
    </>
  );
}
