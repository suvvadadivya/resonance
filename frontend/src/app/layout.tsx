import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/ui/Providers";

export const metadata: Metadata = {
  title: "Resonance — Music-Driven Action RPG",
  description: "A fantasy action RPG where your musical soul shapes your adventure.",
  keywords: ["music", "RPG", "action", "Spotify", "game"],
  openGraph: {
    title: "Resonance",
    description: "Your music identity becomes your fantasy character.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
