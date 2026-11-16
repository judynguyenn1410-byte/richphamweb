import { Great_Vibes, Nunito_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { baseMetadata } from "@/lib/seo/metadata";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

const nunito = Nunito_Sans({ variable: "--font-nunito-sans", subsets: ["latin"] });
// Editorial serif, used sparingly for statement lines.
// Handwritten script, used only for Rich's signature.
const greatVibes = Great_Vibes({ variable: "--font-great-vibes", subsets: ["latin"], weight: "400" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata = {
  ...baseMetadata,
  // This is a copy of richpham.com — keep it out of search results so it never competes with the real site.
  robots: { index: false, follow: false },
  icons: { icon: "/media/fb347a_61f7f33069974a1dadd87e36f90bf286.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${playfair.variable} ${greatVibes.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>
          <div className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-50 h-1 origin-left scale-x-0 bg-gold" aria-hidden />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
