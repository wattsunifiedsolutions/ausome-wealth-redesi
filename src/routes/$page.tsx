import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { DraPage, pageHead } from "../components/DraPage";
import { pages } from "../content/dra-pages";

export const Route = createFileRoute("/$page")({
  loader: ({ params, location }) => {
    const name = params.page.replace(/\.html$/, "");
    if (!Object.prototype.hasOwnProperty.call(pages, name)) throw notFound();

    const suffix = location.searchStr + (location.hash ? "#" + location.hash : "");
    if (name === "tax-waitlist") {
      throw redirect({ href: "https://waitlist.downrightausomewealth.com/" + suffix, statusCode: 301 });
    }
    if (name === "index" || params.page !== name) {
      throw redirect({ href: (name === "index" ? "/" : "/" + name) + suffix, statusCode: 301 });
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
