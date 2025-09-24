import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Chill Vibes Music Hub",
  description: "Relax, listen, and enjoy curated chill music playlists by AQSA MALIK.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
