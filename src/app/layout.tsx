import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://rakib-portfolio-peach.vercel.app";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rakib Hasan | Full Stack Developer (MERN)",
    template: "%s | Rakib Hasan",
  },
  description:
    "Personal portfolio of Rakib Hasan — Full Stack Developer and CSE student building modern web applications using React, Next.js, Node.js, Express.js, and MongoDB.",
  applicationName: "Rakib Hasan Portfolio",
  keywords: [
    "Rakib Hasan",
    "Full Stack Developer",
    "MERN Stack Developer",
    "MERN Stack",
    "Frontend Developer",
    "Backend Developer",
    "Web Developer Bangladesh",
    "Next.js Developer",
    "React Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "Tailwind CSS",
    "REST API Development",
    "Bazar Dor",
    "FitLog",
    "Dev Stack Builder",
    "Dhaka International University",
    "CSE Student Bangladesh",
  ],
  authors: [{ name: "Rakib Hasan", url: siteUrl }],
  creator: "Rakib Hasan",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Rakib Hasan | Full Stack Developer (MERN)",
    description:
      "Explore the projects, technical skills, and portfolio of Rakib Hasan — Full Stack Developer specializing in modern web technologies.",
    url: siteUrl,
    type: "website",
    siteName: "Rakib Hasan Portfolio",
    locale: "en_US",
    images: [
      {
        url: "/assets/Professional%20Tech%20Workspace%20Portrait.png",
        width: 1200,
        height: 630,
        alt: "Rakib Hasan — Full Stack Developer (MERN)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakib Hasan | Full Stack Developer (MERN)",
    description:
      "Explore the projects, technical skills, and portfolio of Rakib Hasan.",
    images: ["/assets/Professional%20Tech%20Workspace%20Portrait.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
