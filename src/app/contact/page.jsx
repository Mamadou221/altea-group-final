"use client";
import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Section from "../../components/Section";

export default function ContactPage(){
  const { t } = useContext(LanguageContext);
  const [status, setStatus] = useState(null);
  const handle = (e)=>{ e.preventDefault(); setStatus('sent'); setTimeout(()=>setStatus(null),2500); };

  return (
    <div className="pt-10">
      <section className="py-20"><div className="container"><h1 className="text-4xl font-bold">{t("contact.title")}</h1><p className="mt-3 text-gray-600 dark:text-gray-300">{t("contact.subtitle")}</p></div></section>
      <Section title={t("contact.title")} subtitle={t("contact.subtitle")}>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handle} className="card p-6 space-y-4">
            <label className="block text-sm">{t("contact.form.name")}<input required className="w-full mt-1 p-2 border rounded" /></label>
            <label className="block text-sm">{t("contact.form.email")}<input required type="email" className="w-full mt-1 p-2 border rounded" /></label>
            <label className="block text-sm">{t("contact.form.message")}<textarea required className="w-full mt-1 p-2 border rounded" rows="5" /></label>
            <button className="btn-primary" type="submit">{t("contact.form.send")}</button>
            {status==='sent' && <div className="text-green-600">Message envoyé</div>}
          </form>
          <div className="card p-6">
            <h3 className="font-semibold">{t("contact.title")}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">contact@alteagroup.com</p>
            <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">+221 77 123 45 67</p>
            <iframe title="map" src="https://www.google.com/maps?q=Dakar,+Senegal&output=embed" className="w-full h-48 border-0 rounded mt-4"/>
          </div>
        </div>
      </Section>
    </div>
  );
}