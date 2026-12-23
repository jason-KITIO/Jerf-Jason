import { AboutView } from "@/components/views/AboutView";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("de", "about");

export default function P() {
  return <AboutView locale="de" />;
}
