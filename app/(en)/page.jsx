import Home from "../../components/Home";
import { buildMetadata } from "../../lib/seo";

export const metadata = buildMetadata("en", "home");

export default function Page() {
  return <Home code="en" />;
}
