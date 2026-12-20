import Link from "next/link";
import { getTranslations } from "next-intl/server";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import Sectors from "@/components/Sectors";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import TemplateCard from "@/components/TemplateCard";
import type { ApiProjectsResponse } from "./templates/_types/template.t";

export default async function HomePage() {
  const [t, data] = await Promise.all([
    getTranslations("templates"),
    fetch("https://cms-mauve-iota.vercel.app/api/projects"),
  ]);
  const projects: ApiProjectsResponse = await data.json();
  return (
    <>
      <Hero />
      <About />
      <Sectors />

      <section className="bg-navy text-white">
        <div className="container-page py-20 lg:py-28">
          <h2 className="text-center text-3xl font-bold leading-[1.5] sm:text-[2.6rem] sm:leading-[1.45]">
            {t("title")}
          </h2>
          <p className="mb-8 mt-4 text-center text-lg text-[#d3d9f2]">
            {t("text")}
          </p>
          <SearchBar />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {projects.data.slice(0, 6).map((template) => (
              <TemplateCard key={template.slug} template={template} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/templates" className="btn btn-primary">
              {t("more")}
            </Link>
          </div>
        </div>
      </section>

      <Services />
      <Features />
      <Cta />
      <Steps />
      <Faq />
      <Contact />
    </>
  );
}
