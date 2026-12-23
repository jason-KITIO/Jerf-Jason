import { LegalView } from "@/components/views/LegalView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "legal");

export default function P() {
  return <LegalView locale="de" page="legal" />;
}
