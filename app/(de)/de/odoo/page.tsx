import { ServiceView } from "@/components/views/ServiceView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "odoo");

export default function P() {
  return <ServiceView locale="de" page="odoo" />;
}
