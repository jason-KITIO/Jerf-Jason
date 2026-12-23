import { RootShell, rootMetadata } from "@/lib/root-layout";
import "../globals.css";

export { viewport } from "@/lib/root-layout";
export const metadata = rootMetadata("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="fr">{children}</RootShell>;
}
