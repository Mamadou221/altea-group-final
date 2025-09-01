"use client";
import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Section from "../../components/Section";

export default function AboutPage(){
  const { t } = useContext(LanguageContext);
  return (
    <div className="pt-10">
      <section className="py-20 bg-gradient-to-br from-white to-blue-50 dark:from-gray-950 dark:to-gray-900">
        <div className="container"><h1 className="text-4xl font-bold">{t("about.title")}</h1><p className="mt-3 text-gray-600 dark:text-gray-300">{t("about.lead")}</p></div>
      </section>
      <Section title={t("about.title")} subtitle={t("about.lead")}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div><p className="text-gray-700 dark:text-gray-300">{t("about.body")}</p></div>
          <div className="card p-4"><img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80" alt="about" className="w-full h-64 object-cover rounded-md" /></div>
        </div>
      </Section>
    </div>
  );
}