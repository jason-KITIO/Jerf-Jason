"use client";

import { CrashScreen } from "@/components/CrashScreen";

export default function Crash({ error }: { error: Error }) {
  return <CrashScreen locale="de" error={error} />;
}
