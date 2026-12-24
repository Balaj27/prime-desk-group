import Clients from "@/components/sections/Clients";
import Cta from "@/components/sections/Cta";
import Impact from "@/components/sections/Impact";
import PageIntro from "@/components/sections/PageIntro";
import PageShell from "@/components/sections/PageShell";
import Team from "@/components/sections/Team";
import Values from "@/components/sections/Values";
import JsonLd from "@/components/ui/JsonLd";
import landing from "@/data/landing-page.json";
import pages from "@/data/pages.json";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

const page = pages.about;
const title = "About PrimeDesk | Marketing Agency for Small Teams and Owner-Led Businesses";
const description = "PrimeDesk is a team of marketers, designers and developers. Our services fit best for owner-led businesses and small teams that are busy serving their clients.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/about",
  image: "/og/about.jpg",
});

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={webPageSchema("AboutPage", title, "/about", description)} />
      <JsonLd data={breadcrumbSchema("About", "/about")} />
      <PageIntro content={page.hero} />
      <Impact content={page.impact} />
      <Clients content={landing.clients} />
      <Values content={page.different} imageLeftOnDesktop tabletUntil1440 />
      <Team content={page.team} />
      <Cta content={page.cta} />
    </PageShell>
  );
}
