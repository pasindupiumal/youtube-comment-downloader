import Home from "../../../components/Home";
import { buildMetadata } from "../../../lib/seo";

export async function generateMetadata({ params }) {
  return buildMetadata((await params).locale, "home");
}

export default async function Page({ params }) {
  return <Home code={(await params).locale} />;
}
