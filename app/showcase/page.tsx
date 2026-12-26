import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Resilience Reading Room",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ShowcasePage() {
  permanentRedirect("/");
}
