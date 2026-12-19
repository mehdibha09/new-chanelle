import "@fontsource-variable/inter";
import "./globals.css";
export const metadata = {
  title: "Bridge from Scratch · Builder Studio",
  description: "Preview Arabic captions and animation in Builder Studio.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
