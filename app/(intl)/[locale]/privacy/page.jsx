import Privacy from "../../../../components/Privacy";
import { buildMetadata } from "../../../../lib/seo";

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "privacy");
}

export default async function Page({ params }) {
  return <Privacy code={(await params).locale} />;
}
