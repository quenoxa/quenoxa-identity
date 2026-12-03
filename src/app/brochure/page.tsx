import type { Metadata } from "next";
import { BrochureReader } from "@/components/brochure/BrochureReader";

export const metadata: Metadata = {
  title: "QUENOXA — Company Profile",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function BrochurePage() {
  return <BrochureReader pdfUrl="/brochure/quenoxa-company-profile.pdf" />;
}
