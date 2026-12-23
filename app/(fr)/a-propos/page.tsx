import { AboutView } from "@/components/views/AboutView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "about");

export default function P() {
  return <AboutView locale="fr" />;
}
