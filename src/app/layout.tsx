import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "WorkSphere | Global Professional Ecosystem Platform",
  description: "A unified professional ecosystem where freelancers, remote employees, employers, startups, researchers, and consultants interact within one platform.",
  openGraph: {
    title: "WorkSphere | Global Professional Ecosystem Platform",
    description: "One professional identity for job hunting, freelancing, hiring, and building reputation.",
    type: "website",
    url: "https://worksphere.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <head>
        {/* Schema.org Organization markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "WorkSphere",
              "url": "https://worksphere.com",
              "logo": "https://worksphere.com/logo.png",
              "sameAs": [
                "https://linkedin.com/company/worksphere",
                "https://twitter.com/worksphere"
              ]
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
