import type { Metadata } from "next";
import "./globals.css";
import Header from "./component/layout/header/Header";
import Footer from "./component/layout/footer/Footer";

export const metadata: Metadata = {
  title: "MediVanta",
  description: "Medical HealthCare Service",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
