import { ContactView } from "@/components/views/ContactView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "contact");

export default function P() {
  return <ContactView locale="fr" />;
}
