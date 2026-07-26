import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { AppProvider } from "./context/useCurrentNavigation";

export const metadata: Metadata = {
  title: "Linto Visual Creation — Video Editor & Motion Designer",
  description:
    "Linto Visual Creation — crafting high-impact visual stories with creativity and AI. Video editing, motion graphics, graphic design, and AI content creation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <AppProvider>
        <body className="min-h-full flex flex-col bg-black text-white">
          <div className="grain" />

          <Nav />

          <main className="flex-1">{children}</main>

          <Footer />
        </body>
      </AppProvider>
    </html>
  );
}
