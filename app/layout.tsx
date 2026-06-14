import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Videla Constructora",
  description: "Gestión integral de obras para constructoras",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
