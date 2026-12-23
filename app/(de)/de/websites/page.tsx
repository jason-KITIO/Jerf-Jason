import { ServiceView } from "@/components/views/ServiceView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "web");

export default function P() {
  return <ServiceView locale="de" page="web" />;
}
