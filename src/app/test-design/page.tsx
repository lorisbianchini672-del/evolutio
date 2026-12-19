import type { Metadata } from "next";
import { SwPage } from "@/components/test-design/sw-page";
import "./sw.css";

export const metadata: Metadata = {
  title: "Test du nouveau design · Evolutio",
  robots: { index: false, follow: false },
};

export default function TestDesignPage() {
  return <SwPage />;
}
