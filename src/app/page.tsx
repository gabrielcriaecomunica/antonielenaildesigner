import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileFloatingCta } from "@/components/MobileFloatingCta";
import { HeroStudio } from "@/components/studio/HeroStudio";
import { ServiceList } from "@/components/studio/ServiceList";
import { Gallery } from "@/components/studio/Gallery";
import { AboutStudio } from "@/components/studio/AboutStudio";
import { ProcessSection } from "@/components/studio/ProcessSection";
import { Testimonials } from "@/components/studio/Testimonials";
import { CourseBanner } from "@/components/studio/CourseBanner";
import { ContactSection } from "@/components/studio/ContactSection";
import { SITE_CONFIG, STUDIO_CONTENT } from "@/data/content";

export const metadata: Metadata = {
  title: SITE_CONFIG.seo.studioTitle,
  description: SITE_CONFIG.seo.studioDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_CONFIG.seo.studioTitle,
    description: SITE_CONFIG.seo.studioDescription,
    url: "/",
  },
};

export default function StudioPage() {
  const beautySalonSchema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}/images/hero-alongamento-nude.jpg`,
    description: SITE_CONFIG.seo.studioDescription,
    telephone: SITE_CONFIG.whatsappDisplay,
    sameAs: [SITE_CONFIG.instagramUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.zip,
      addressCountry: "BR",
    },
    makesOffer: STUDIO_CONTENT.services.categories.flatMap((cat) =>
      cat.procedures.map((proc) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: `${cat.name} — ${proc.name}`,
          description: proc.description,
        },
      }))
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(beautySalonSchema) }}
      />
      <Header variant="light" />
      <main id="conteudo-principal">
        <HeroStudio />
        <ServiceList />
        <Gallery />
        <AboutStudio />
        <ProcessSection />
        <Testimonials />
        <CourseBanner />
        <ContactSection />
      </main>
      <Footer />
      <MobileFloatingCta mode="studio" />
    </>
  );
}
