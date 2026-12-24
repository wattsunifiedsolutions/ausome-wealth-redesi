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
import { installTaxBookingEmbed } from "../lib/tax-booking-embed";

export const Route = createFileRoute("/$page")({
  loader: ({ params, location }) => {
    const redirects: Record<string, string> = {
      "credit-services": "/credit-repair",
      "book-an-appointment": "/book-a-consultation",
      faqs: "/faq",
      appointment: "/book-a-consultation", contracts: "https://funnel.downrightausomewealth.com/contracts",
      "tax-services": "/tax-preparation",
      "credit-resources": "/credit-repair",
      diy: "/diy-credit-repair",
      "credit-repair.html": "/credit-repair",
      "tax-preparation.html": "/tax-preparation",
      "home-page": "/",
      testimonials: "/about#results",
      "testimonials.html": "/about#results",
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
    if (name === "book-tax-consultation") return installTaxBookingEmbed();
    if (name === "credit-onboarding") return installOnboardingEmbed();
    return name === "tax-mentorship" ? installTaxMentorshipAnim() : undefined;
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
  useEffect(() => { if (name !== "book-a-consultation" && name !== "book-tax-consultation") return; if (document.getElementById("credit-monitoring-next-step")) return; const s = document.createElement("section"); s.id = "credit-monitoring-next-step"; s.setAttribute("style", "background:#0b1f3a;color:#ffffff;padding:56px 24px;text-align:center"); s.innerHTML = '<div style="max-width:820px;margin:0 auto"><p style="color:#c9a227;letter-spacing:2px;text-transform:uppercase;font-size:13px;margin:0 0 12px">Important next step</p><h2 style="margin:0 0 16px;font-size:32px;line-height:1.2;color:#ffffff !important">After scheduling, complete your credit monitoring</h2><p style="margin:0 auto 24px;line-height:1.7;max-width:680px">Once you have scheduled your appointment, please complete your credit monitoring enrollment before your appointment and before service begins, so we can review your full credit profile. Monitoring is provided through MyFreeScoreNow (about $20/month, billed by the monitoring provider).</p><a href="https://app.myfreescorenow.com/enroll/B02A8436?s=MXxmYWxzZQ%3D%3D" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#c9a227;color:#0b1f3a;font-weight:700;padding:14px 28px;border-radius:999px;text-decoration:none">Complete Credit Monitoring</a><p style="margin:20px 0 0">Questions? Call 470-516-1141.</p></div>'; const footer = document.querySelector("footer"); if (footer && footer.parentNode) footer.parentNode.insertBefore(s, footer); else document.body.appendChild(s); }, [name]); return <DraPage key={name} name={name} />;
}
