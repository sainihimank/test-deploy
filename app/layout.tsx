import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "Pixel Perfect Pages",
  description: "Next.js migration with unchanged UI/UX",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
