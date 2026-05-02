import "./globals.css";
import SiteLayout from "@/components/SiteLayout";

export const metadata = {
  title: "Kos Bahagia - Kost Sejahtera",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-cream-custom text-dark-green antialiased">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
