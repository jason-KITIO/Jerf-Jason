import { LegalView } from "@/components/views/LegalView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "legal");

export default function P() {
  return <LegalView locale="fr" page="legal" />;
}
