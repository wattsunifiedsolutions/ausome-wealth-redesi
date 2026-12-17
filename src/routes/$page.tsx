import { useEffect } from "react";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { DraPage, pageHead } from "../components/DraPage";
import { pages } from "../content/dra-pages";
import { installTaxRequestTracking } from "../lib/tax-request-tracking";
import { installCreditCheckout } from "../lib/credit-checkout";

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
  }, [name]);
  return <DraPage key={name} name={name} />;
}
