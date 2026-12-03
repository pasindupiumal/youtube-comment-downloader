import Privacy from "../../../components/Privacy";
import { buildMetadata } from "../../../lib/seo";

export const metadata = buildMetadata("en", "privacy");

export default function Page() {
  return <Privacy code="en" />;
}
