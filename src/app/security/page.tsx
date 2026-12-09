import type { Metadata } from "next";
import { securityBody } from "@/content/security-body";
import "@/styles/security.css";

const DESCRIPTION =
  "How we handle patient data: where it lives in a clinic system, what protects it at each point, and who does what.";

export const metadata: Metadata = {
  title: "How we handle patient data",
  description: DESCRIPTION,
  alternates: { canonical: "/security" },
  openGraph: { title: "How we handle patient data | Coastal Vanguard", description: DESCRIPTION, url: "/security" },
};

// The page opens on the drawing: html.draw-arrive holds its line undrawn from first paint (site.css), and
// site.js plays it once in view. Inline and first in the body, so it runs before anything below paints.
const DRAW_ARRIVE =
  "if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('draw-arrive');";

export default function Security() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: DRAW_ARRIVE }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: securityBody }} />
    </>
  );
}
