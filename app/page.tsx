import Portfolio from "../components/Portfolio";
import { AboutSection, EducationSection, ExperienceSection, PortfolioFooter } from "../components/PortfolioStaticSections";
import { personal, profiles } from "../components/data";
import { getSiteUrl, siteDescription } from "../lib/site";

export default function Home() {
  const site = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    ...(site ? { url: site.href } : {}),
    name: `${personal.name} — Portfolio`,
    description: siteDescription,
    mainEntity: {
      "@type": "Person",
      name: personal.name,
      jobTitle: personal.role,
      description: personal.about,
      sameAs: Object.values(profiles),
      ...(site ? { url: site.href } : {}),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Portfolio aboutSection={<AboutSection />} educationSection={<EducationSection />} experienceSection={<ExperienceSection />} footer={<PortfolioFooter />} />
    </>
  );
}
