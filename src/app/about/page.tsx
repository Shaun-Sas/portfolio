import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";
import { profile } from "@/config/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Background, engineering principles, experience, and toolbox of ${profile.name}.`,
};

export default function AboutPage() {
  return <AboutClient />;
}
