import type { Metadata } from "next";

import "@/features/portfolio/styles/site.css";
import "@/features/portfolio/styles/home.css";
import "@/features/portfolio/styles/about.css";
import "@/features/portfolio/styles/projects.css";
import "@/features/portfolio/styles/writing-indexes.css";
import "@/features/portfolio/styles/writing-details.css";
import "@/features/portfolio/styles/project-detail.css";
import "@/features/portfolio/styles/catalog.css";
import "@/features/portfolio/styles/contact.css";
import "@/features/portfolio/styles/motion.css";

import { getCachedPublicSiteSettings } from "@/features/site-settings/api/public-site-settings";
import { PortfolioLayout } from "@/features/portfolio/components/portfolio-layout";
import { getPublicNavigation } from "@/features/navigation/api/navigation-api";

export const instant = false;

export const metadata: Metadata = {
  title: "Home",
};

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const siteSettings = await getCachedPublicSiteSettings();
  let navigation;
  try {
    navigation = await getPublicNavigation();
  } catch (error) {
    console.error("Could not load public navigation.", error);
    navigation = null;
  }
  return (
    <PortfolioLayout settings={siteSettings} navigation={navigation}>
      {children}
    </PortfolioLayout>
  );
}
