import type { Metadata } from "next";
import { ServiceDetailPage } from "@/components/KaizenWebsite";

export const metadata: Metadata = {
  title: "Accounting Services",
  description:
    "Bookkeeping, account reconciliation, monthly reporting, payroll coordination, and accounting support from Kaixen.",
};

export default function AccountingPage() {
  return <ServiceDetailPage serviceKey="accounting" />;
}
