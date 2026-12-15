import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";
import { profile } from "@/config/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} for projects, collaborations, or engineering opportunities.`,
};

export default function ContactPage() {
  return <ContactClient />;
}
