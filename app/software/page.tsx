import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/KaizenWebsite";

export const metadata: Metadata = {
  title: "Software Development Services",
  description:
    "Custom software development, dashboards, portals, integrations, automation, and long-term support from Kaixen.",
};

export default function SoftwarePage() {
  return <ServiceDetailPage serviceKey="software" />;
}
