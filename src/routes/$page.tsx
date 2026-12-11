import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { DraPage, pageHead } from "../components/DraPage";
import { pages } from "../content/dra-pages";

export const Route = createFileRoute("/$page")({
  loader: ({ params, location }) => {
    if (params.page === "credit-resources" || params.page === "tax-services") throw notFound(); if (params.page === "credit-services") throw redirect({ href: "/credit-repair" + location.searchStr, statusCode: 301 }); if (params.page === "book-an-appointment") throw redirect({ href: "/book-a-consultation" + location.searchStr, statusCode: 301 }); if (params.page === "faqs") throw redirect({ href: "/faq" + location.searchStr, statusCode: 301 }); if (params.page === "waitlist") throw redirect({ href: "https://waitlist.downrightausomewealth.com/" + location.searchStr, statusCode: 301 });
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
  return <DraPage key={name} name={name} />;
}
