import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maheshwari Khobare - AI Creative Director & GenAI Artist",
  description:
    "AI Creative Director & GenAI Artist specializing in cinematic visual creation, node-based workflows, ComfyUI pipelines, SDXL, Midjourney, Higgsfield AI, Seedance, and Flora AI.",
  keywords: [
    "Maheshwari Khobare",
    "AI Creative Director",
    "GenAI Artist",
    "ComfyUI Pipelines",
    "Node-Based AI Workflows",
    "SDXL Workflow Development",
    "Midjourney Concept Design",
    "Higgsfield AI",
    "Seedance",
    "Flora AI",
    "Image-to-Video Pipelines",
    "Cinematic AI Production",
    "Prompt Engineering",
    "Character Consistency Workflows",
    "UI/UX Designer",
    "Portfolio",
  ],
  authors: [{ name: "Maheshwari Khobare" }],
  creator: "Maheshwari Khobare",
  publisher: "Maheshwari Khobare",

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Maheshwari Khobare - AI Creative Director & GenAI Artist",
    description:
      "AI Creative Director & GenAI Artist specializing in cinematic visual creation, node-based workflows, ComfyUI pipelines, SDXL, Midjourney, Higgsfield AI, Seedance, and Flora AI.",
    siteName: "Maheshwari Khobare Portfolio",
  },

  twitter: {
    card: "summary_large_image",
    title: "Maheshwari Khobare - AI Creative Director & GenAI Artist",
    description:
      "AI Creative Director & GenAI Artist specializing in cinematic visual creation, node-based workflows, ComfyUI pipelines, SDXL, Midjourney, Higgsfield AI, Seedance, and Flora AI.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}