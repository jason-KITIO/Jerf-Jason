import { ServiceView } from "@/components/views/ServiceView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "ki");

export default function P() {
  return <ServiceView locale="fr" page="ki" />;
}
