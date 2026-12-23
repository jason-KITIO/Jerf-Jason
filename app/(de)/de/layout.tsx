import { RootShell, rootMetadata } from "@/lib/root-layout";
import "../../globals.css";

export { viewport } from "@/lib/root-layout";
export const metadata = rootMetadata("de");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="de">{children}</RootShell>;
}
