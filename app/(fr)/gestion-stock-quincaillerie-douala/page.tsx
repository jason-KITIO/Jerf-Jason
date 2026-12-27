import { GuideView } from "@/components/views/GuideView";
import { QUINCAILLERIE } from "@/content/guides";
import { guideMeta } from "@/lib/meta";

export const metadata = guideMeta(QUINCAILLERIE);

export default function P() {
  return <GuideView guide={QUINCAILLERIE} />;
}
