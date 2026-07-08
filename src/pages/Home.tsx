import { lazy, Suspense } from "react";
import { SEO } from "@/components/SEO";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";

// Below-the-fold sections are code-split and lazily loaded to keep the
// initial bundle small and improve Largest Contentful Paint.
const Experience = lazy(() =>
  import("@/components/sections/Experience").then((m) => ({
    default: m.Experience,
  })),
);
const Projects = lazy(() =>
  import("@/components/sections/Projects").then((m) => ({
    default: m.Projects,
  })),
);
const Skills = lazy(() =>
  import("@/components/sections/Skills").then((m) => ({ default: m.Skills })),
);
const Education = lazy(() =>
  import("@/components/sections/Education").then((m) => ({
    default: m.Education,
  })),
);
const Services = lazy(() =>
  import("@/components/sections/Services").then((m) => ({
    default: m.Services,
  })),
);
const Testimonials = lazy(() =>
  import("@/components/sections/Testimonials").then((m) => ({
    default: m.Testimonials,
  })),
);
const Contact = lazy(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact })),
);

/** Lightweight fallback while a lazy section chunk loads. */
function SectionFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SEO />
      <Hero />
      <About />
      <Suspense fallback={<SectionFallback />}>
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Services />
        <Testimonials />
        <Contact />
      </Suspense>
    </>
  );
}
