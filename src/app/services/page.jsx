"use client";
import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Section from "../../components/Section";

const serviceCards = [
  { id: "immobilier", titleKey: "services.immobilier.title", shortKey: "services.immobilier.short", longKey: "services.immobilier.long", img: "https://images.unsplash.com/photo-1560184897-6c3b4e9e9b4f?w=1400&q=80" },
  { id: "construction", titleKey: "services.construction.title", shortKey: "services.construction.short", longKey: "services.construction.long", img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1400&q=80" },
  { id: "import_export", titleKey: "services.import_export.title", shortKey: "services.import_export.short", longKey: "services.import_export.long", img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1400&q=80" },
  { id: "agronomie", titleKey: "services.agronomie.title", shortKey: "services.agronomie.short", longKey: "services.agronomie.long", img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=1400&q=80" }
];

export default function ServicesPage() {
  const { t } = useContext(LanguageContext);
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="pt-10">
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white dark:from-gray-950 dark:to-gray-900">
        <div className="container">
          <h1 className="text-4xl font-bold">{t("nav.services")}</h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">{t("services.subtitle")}</p>
        </div>
      </section>

      <Section title={t("nav.services")} subtitle={t("services.subtitle")}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map(s => (
            <article key={s.id} className="bg-white dark:bg-gray-900 shadow-lg rounded-xl overflow-hidden transition hover:shadow-xl">
              <img src={s.img} alt={s.id} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-semibold">{t(s.titleKey)}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{t(s.shortKey)}</p>
                <button onClick={() => setExpanded(expanded===s.id?null:s.id)} className="mt-4 text-blue-600 dark:text-blue-400">
                  {expanded===s.id ? t("buttons.show_less") : t("buttons.learn_more")}
                </button>
                {expanded===s.id && (
                  <div className="mt-4 p-4 bg-blue-50 dark:bg-gray-800 rounded-md transition-all">
                    <p className="text-sm text-gray-700 dark:text-gray-300">{t(s.longKey)}</p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </div>
);
}