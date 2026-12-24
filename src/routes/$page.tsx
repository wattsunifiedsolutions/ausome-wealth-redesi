import { useEffect } from "react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { DraPage } from "../components/DraPage";
import { pageHead } from "../lib/page-head";
import { pages } from "../content/dra-pages";
import { installTaxRequestTracking } from "../lib/tax-request-tracking";
import { installCreditCheckout } from "../lib/credit-checkout";
import { installTaxMentorshipAnim } from "../lib/tax-mentorship-anim";
import { installContactReasonPreselect } from "../lib/contact-reason";
import { installMentorshipEnrollEmbed } from "../lib/mentorship-enroll-embed";
import { installOnboardingEmbed } from "../lib/onboarding-embed";
import { installTaxBookEmbed } from "../lib/tax-book-embed";

export const Route = createFileRoute("/$page")({
  loader: ({ params, location }) => {
    const redirects: Record<string, string> = {
      "credit-services": "/credit-repair",
      "book-an-appointment": "/book-a-consultation",
      faqs: "/faq",
      appointment: "/book-a-consultation",
      "tax-services": "/tax-preparation",
      "credit-resources": "/credit-repair",
      diy: "/diy-credit-repair",
      "credit-repair.html": "/credit-repair",
      "tax-preparation.html": "/tax-preparation",
      "home-page": "/",
      testimonials: "/about#results",
      "testimonials.html": "/about#results",
      "book-tax-consultation": "/tax-preparation#book-tax",
      // Orphaned build artifacts: the design-review mock and the superseded
      // full-service credit page both duplicate live content under a second URL.
      "interior-review": "/",
      "full-service-credit-repair": "/credit-repair",
    };
    if (redirects[params.page])
      throw redirect({ href: redirects[params.page] + location.searchStr, statusCode: 301 });
    if (params.page === "waitlist")
      throw redirect({
        href: "https://waitlist.downrightausomewealth.com/" + location.searchStr,
        statusCode: 301,
      });
    const publicPages: Record<string, string> = {
      "tax-preparation": "tax-services",
    };
    const name = publicPages[params.page] ?? params.page;
    if (name === "index" || !Object.prototype.hasOwnProperty.call(pages, name)) {
      throw notFound();
    }
    if (name === "tax-waitlist") {
      throw redirect({
        href: "https://waitlist.downrightausomewealth.com/" + location.searchStr,
        statusCode: 301,
      });
    }
    return { name };
  },
  head: ({ loaderData }) => (loaderData ? pageHead(loaderData.name) : {}),
  component: Page,
});

function Page() {
  const { name } = Route.useLoaderData();
  useEffect(() => {
    if (name === "tax-request") installTaxRequestTracking();
    if (name === "credit-checkout") installCreditCheckout();
    if (name === "contact") installContactReasonPreselect();
    if (name === "tax-mentorship-enroll") installMentorshipEnrollEmbed();
    if (name === "credit-onboarding") return installOnboardingEmbed();
    return name === "tax-mentorship" ? installTaxMentorshipAnim() : undefined;
  }, [name]);

  // Tax Preparation: load the booking widget helper so the embedded calendar
  // auto-resizes to its content instead of clipping dates.
  useEffect(() => {
    if (name !== "tax-services") return;
    return installTaxBookEmbed();
  }, [name]);

  // Scroll to an in-page anchor after mount (e.g. /about#results).
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash);
      if (!target) return;
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [name]);
  return <DraPage key={name} name={name} />;
}
