import { HomeView } from "@/components/views/HomeView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("fr", "home");

export default function P() {
  return <HomeView locale="fr" />;
}
