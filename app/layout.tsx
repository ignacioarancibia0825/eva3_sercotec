import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "../context/ModalContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import RegisterModal from "../components/RegisterModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Centro de Negocios Sercotec Santiago | Asesorías y Talleres Gratuitos",
  description: "Plataforma informativa del Centro de Desarrollo de Negocios Sercotec Santiago. Asesorías técnicas, talleres gratuitos y acompañamiento empresarial para pymes de Santiago y Providencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ModalProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <RegisterModal />
        </ModalProvider>
      </body>
    </html>
  );
}

