import { createFileRoute } from "@tanstack/react-router";
import { DraPage } from "../components/DraPage";
import { pageHead } from "../lib/page-head";
export const Route = createFileRoute("/")({
  head: () => pageHead("index"),
  component: () => <DraPage name="index" />,
});
