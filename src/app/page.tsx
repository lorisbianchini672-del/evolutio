import type { Metadata } from "next";
import { SwPage } from "@/components/test-design/sw-page";

export const metadata: Metadata = {
  alternates: { canonical: "/", languages: { fr: "/", en: "/en" } },
};

export default function Home() {
  return <SwPage />;
}
