import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";
import { MobileFloatingCta } from "@/components/MobileFloatingCta";
import { HeroCourse } from "@/components/course/HeroCourse";
import { ForWhom } from "@/components/course/ForWhom";
import { CourseModules } from "@/components/course/CourseModules";
import { TeacherBio } from "@/components/course/TeacherBio";
import { BeforeAfterSlider } from "@/components/course/BeforeAfterSlider";
import { Pricing } from "@/components/course/Pricing";
import { FAQ } from "@/components/course/FAQ";
import { CourseFinalCta } from "@/components/course/CourseFinalCta";
import { COURSE_CONTENT, SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: SITE_CONFIG.seo.courseTitle,
  description: SITE_CONFIG.seo.courseDescription,
  alternates: {
    canonical: "/curso",
  },
  openGraph: {
    title: SITE_CONFIG.seo.courseTitle,
    description: SITE_CONFIG.seo.courseDescription,
    url: "/curso",
    images: [
      {
        url: "/images/curso-hero-antoniele.jpg",
        width: 900,
        height: 1200,
        alt: "Curso Manicure Perfeita — Antoniele Santos",
      },
    ],
  },
};

export default function CursoPage() {
  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: COURSE_CONTENT.pricing.courseName,
    description: SITE_CONFIG.seo.courseDescription,
    url: `${SITE_CONFIG.siteUrl}/curso`,
    inLanguage: "pt-BR",
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.brandName,
      sameAs: SITE_CONFIG.instagramUrl,
    },
    instructor: {
      "@type": "Person",
      name: "Antoniele Santos",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT12M",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <CustomCursor />
      <Header variant="dark" />
      <main id="conteudo-principal">
        <HeroCourse />
        <ForWhom />
        <CourseModules />
        <TeacherBio />
        <BeforeAfterSlider />
        <Pricing />
        <FAQ />
        <CourseFinalCta />
      </main>
      <Footer />
      <MobileFloatingCta message={SITE_CONFIG.whatsappCourseMessage} />
    </>
  );
}
