import { ContactView } from "@/components/views/ContactView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "contact");

export default function P() {
  return <ContactView locale="de" />;
}
