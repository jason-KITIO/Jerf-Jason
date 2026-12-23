import { ServiceView } from "@/components/views/ServiceView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "ki");

export default function P() {
  return <ServiceView locale="de" page="ki" />;
}
