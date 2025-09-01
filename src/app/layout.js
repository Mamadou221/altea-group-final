import { Inter } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { LanguageProvider } from "../context/LanguageContext";
import { ThemeProvider } from "../context/ThemeProvider"; // ✅ ajout

const inter = Inter({ subsets: ["latin"] });

// ✅ Metadata possible (Next 13+)
export const metadata = {
  title: "Altea Group",
  description: "Site officiel Altea Group",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={inter.className}>
        {/* ✅ Le ThemeProvider englobe tout */}
        <ThemeProvider>
          <LanguageProvider>
            <Header />
            <main className="pt-20">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
