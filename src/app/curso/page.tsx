import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileFloatingCta } from "@/components/MobileFloatingCta";
import { HeroCourse } from "@/components/course/HeroCourse";
import { CourseProposal } from "@/components/course/CourseProposal";
import { CourseModules } from "@/components/course/CourseModules";
import { ForWhom } from "@/components/course/ForWhom";
import { TeacherBio } from "@/components/course/TeacherBio";
import { CourseFormat } from "@/components/course/CourseFormat";
import { Pricing } from "@/components/course/Pricing";
import { FAQ } from "@/components/course/FAQ";
import { COURSE_CONTENT, SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: SITE_CONFIG.seo.courseTitle,
  description: SITE_CONFIG.seo.courseDescription,
  alternates: {
    canonical: "/curso",
  },
  openGraph: {
    title: `${SITE_CONFIG.seo.courseTitle} · ${SITE_CONFIG.brandName}`,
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
    name: COURSE_CONTENT.enrollment.courseName,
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
      <Header variant="dark" />
      <main id="conteudo-principal" className="pb-16 md:pb-0">
        <HeroCourse />
        <CourseProposal />
        <CourseModules />
        <ForWhom />
        <TeacherBio />
        <CourseFormat />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
      <MobileFloatingCta mode="course" />
    </>
  );
}
