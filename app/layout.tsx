import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Astrologia",
  description: "Personalized daily horoscope in a red/black theme",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        {children}
      </body>
    </html>
  );
}
