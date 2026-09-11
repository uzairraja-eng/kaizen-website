import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/KaizenWebsite";

export const metadata: Metadata = {
  title: "Tax Filing Services",
  description:
    "Tax filing support, return preparation, document review, and filing coordination from Kaixen.",
};

export default function TaxPage() {
  return <ServiceDetailPage serviceKey="tax" />;
}
