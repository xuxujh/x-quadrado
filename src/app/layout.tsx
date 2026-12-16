import type { Metadata } from "next";
import "./globals.scss";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "X-Quadrado",
  description:
    "Dados, design e tecnologia trabalhando como sistema.",
  icons: {
    icon: "/icons/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}