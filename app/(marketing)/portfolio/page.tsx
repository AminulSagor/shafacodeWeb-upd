import type { Metadata } from "next";
import { getPublicProjects } from "@/actions/projects/get-public-projects";
import PortfolioHero from "@/components/portfolio/portfolio-hero";
import PortfolioList from "@/components/portfolio/portfolio-list";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected web apps, mobile apps, dashboards and automation systems designed and developed by ShafaCode.",
  alternates: { canonical: "/portfolio" },
};

const PortfolioPage = async () => {
  const projects = await getPublicProjects();
  const delivered = projects.filter((p) => p.status === "delivered").length;
  const onprogress = projects.length - delivered;

  return (
    <main>
      <PortfolioHero delivered={delivered} onprogress={onprogress} />
      <PortfolioList projects={projects} />
    </main>
  );
};

export default PortfolioPage;
