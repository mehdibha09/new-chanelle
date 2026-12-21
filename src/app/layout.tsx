import "@fontsource-variable/inter";
import "./globals.css";
import meta from "@/episodes/EP001-bridge-from-scratch/episode.json";
import "@/episodes/EP001-bridge-from-scratch/styles.css";
export const metadata = {
  title: meta.studio.documentTitle,
  description: meta.studio.documentDescription,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={meta.lang} dir={meta.dir}>
      <body>{children}</body>
    </html>
  );
}
