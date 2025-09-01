"use client";
import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Section from "../../components/Section";

const projects = [
  {id:'p1', title:'Résidence A', img:'https://images.unsplash.com/photo-1505691723518-36a1e6f7f7b1?w=1200&q=80', desc:'Résidence moderne de 12 logements.'},
  {id:'p2', title:'Centre B', img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1200&q=80', desc:'Centre commercial et bureaux.'},
  {id:'p3', title:'Lotissement C', img:'https://images.unsplash.com/photo-1560184897-6c3b4e9e9b4f?w=1200&q=80', desc:'Aménagement d’un nouveau lotissement.'}
];

export default function ProjectsPage(){
  const { t } = useContext(LanguageContext);
  const [open, setOpen] = useState(null);
  return (
    <div className="pt-10">
      <section className="py-20"><div className="container"><h1 className="text-4xl font-bold">{t("projects.title")}</h1><p className="mt-3 text-gray-600 dark:text-gray-300">{t("projects.lead")}</p></div></section>
      <Section title={t("projects.title")} subtitle={t("projects.lead")}>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(p=>(
            <div key={p.id} className="card overflow-hidden">
              <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
              <div className="p-4"><h3 className="font-semibold">{p.title}</h3><p className="text-sm text-gray-600 dark:text-gray-300">{p.desc}</p>
              <button className="mt-3 text-blue-600" onClick={()=>setOpen(open===p.id?null:p.id)}>{open===p.id? t("buttons.show_less"): t("buttons.view_more")}</button>
              {open===p.id && <div className="mt-2 p-3 rounded bg-blue-50 dark:bg-gray-800 text-sm">Détails: conception, financement, exécution.</div>}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}