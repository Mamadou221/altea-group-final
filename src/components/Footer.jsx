"use client";

import { Facebook, Linkedin, Instagram } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 dark:bg-gray-100 dark:text-gray-700 py-10 mt-10 transition-colors duration-300">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Logo & Nom */}
          <div>
            <h2 className="text-xl font-bold text-white dark:text-gray-900">Altéa Group</h2>
            <p className="mt-2 text-sm">
              Votre partenaire en{" "}
              <span className="text-white dark:text-gray-900">immobilier</span> et{" "}
              <span className="text-white dark:text-gray-900">construction</span>.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-gray-900 mb-3">Liens utiles</h3>
            <ul className="space-y-2">
              {[
                { label: "Accueil", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Immobilier", href: "/immobilier" },
                { label: "Construction", href: "/construction" },
                { label: "Contact", href: "/contact" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-white dark:hover:text-gray-900 transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white dark:text-gray-900 mb-3">Contact</h3>
            <p>
              Email:{" "}
              <a href="mailto:contact@alteagroup.com" className="hover:text-white dark:hover:text-gray-900 transition">
                contact@alteagroup.com
              </a>
            </p>
            <p>Tél : +221 77 123 45 67</p>

            {/* Réseaux sociaux */}
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-gray-900 transition">
                <Facebook size={20} />
              </a>
              <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-gray-900 transition">
                <Linkedin size={20} />
              </a>
              <a href="#" aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="hover:text-white dark:hover:text-gray-900 transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div className="border-t border-gray-700 dark:border-gray-300 mt-8 pt-6 text-center text-sm">
          &copy; {new Date().getFullYear()} Altéa Group SARL. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
