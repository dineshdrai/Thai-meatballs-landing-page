import type { Metadata } from "next";
import "./globals.css";
import "./logo.css";

export const metadata: Metadata = {
  title: "Thai Ghar Buff Meatballs | Premium Frozen Meatballs",
  description: "Premium frozen Thai buff meatballs delivered across Nepal. Cash on delivery available.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
