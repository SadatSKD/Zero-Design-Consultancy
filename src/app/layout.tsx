import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import WebflowInit from "./WebflowInit";
import "./globals.css";
import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  try {
    await dbConnect();
    const settings = await SiteSettings.findOne().lean() as any;
    if (settings) {
      return {
        title: settings.heroTitle || "Zero Design Consultant by Galib",
        description: settings.heroSubtitle || "Innovative architecture firm blending creativity with functionality.",
        icons: {
          icon: settings.mainLogoUrl || "/favicon_backup.ico",
        }
      };
    }
  } catch (e) {
    console.error("Failed to generate layout metadata:", e);
  }
  return {
    title: "Zero Design Consultant by Galib",
    description: "Innovative architecture firm blending creativity with functionality.",
    icons: {
      icon: "/favicon_backup.ico",
    }
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let mainLogoUrl = "/favicon_backup.ico";
  try {
    await dbConnect();
    const settings = await SiteSettings.findOne().lean() as any;
    if (settings && settings.mainLogoUrl) {
      mainLogoUrl = settings.mainLogoUrl;
    }
  } catch (e) {
    console.error("Failed to load settings in RootLayout:", e);
  }

  return (
    <html lang="en" data-wf-site="6992f787e294936178f309fb" suppressHydrationWarning>
      <head>
        <link rel="icon" href={mainLogoUrl} />
        <link href="https://cdn.prod.website-files.com/6992f787e294936178f309fb/css/optik-template.webflow.shared.69680541a.css" rel="stylesheet" type="text/css" />
        <link href="https://fonts.googleapis.com" rel="preconnect"/>
        <link href="https://fonts.gstatic.com" rel="preconnect" crossOrigin="anonymous"/>
      </head>
      <body className={inter.className} suppressHydrationWarning>
        <WebflowInit />
        {children}
        <Script src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6992f787e294936178f309fb" strategy="beforeInteractive" />
        <Script src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/js/webflow.schunk.36b8fb49256177c8.js" strategy="lazyOnload" />
        <Script src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/js/webflow.schunk.fbe985ef71bb7fd5.js" strategy="lazyOnload" />
        <Script src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/js/webflow.8c78a0f5.5b777548e46f43ac.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
