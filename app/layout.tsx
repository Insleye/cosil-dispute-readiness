import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import { SessionProvider } from "next-auth/react";

export const metadata: Metadata = {
  metadataBase: new URL("https://readiness.cosilsolutions.co.uk"),
  title: "Dispute Readiness Check | Cosil Solutions Ltd",
  description:
    "A complimentary self-assessment from Cosil Solutions Ltd to help identify information gaps, assess preparedness and consider appropriate next steps.",
  keywords: [
    "dispute resolution",
    "mediation",
    "housing dispute",
    "property dispute",
    "leasehold dispute",
    "service charge dispute",
    "Housing Ombudsman",
    "complaint handling",
    "tribunal preparation",
    "governance risk",
    "dispute readiness",
    "Cosil Solutions",
  ],
  authors: [{ name: "Cosil Solutions Ltd", url: "https://cosilsolutions.co.uk" }],
  openGraph: {
    title: "Dispute Readiness Check | Cosil Solutions Ltd",
    description:
      "Step back from the immediate dispute and examine how ready you are across six strategic areas before your next decision.",
    url: "https://readiness.cosilsolutions.co.uk",
    siteName: "Cosil Solutions Ltd",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dispute Readiness Check | Cosil Solutions Ltd",
    description:
      "Understand where a matter sits, what risk is forming and what proportionate route may be needed next.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const LIGHT_THEME_COLOR = "hsl(0 0% 100%)";
const DARK_THEME_COLOR = "hsl(240deg 10% 3.92%)";
const THEME_COLOR_SCRIPT = `\
(function() {
  var html = document.documentElement;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', 'theme-color');
    document.head.appendChild(meta);
  }
  function updateThemeColor() {
    var isDark = html.classList.contains('dark');
    meta.setAttribute('content', isDark ? '${DARK_THEME_COLOR}' : '${LIGHT_THEME_COLOR}');
  }
  var observer = new MutationObserver(updateThemeColor);
  observer.observe(html, { attributes: true, attributeFilter: ['class'] });
  updateThemeColor();
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      className={`${geist.variable} ${geistMono.variable}`}
      lang="en-GB"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_COLOR_SCRIPT,
          }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          <Toaster position="top-center" />
          <SessionProvider>{children}</SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

