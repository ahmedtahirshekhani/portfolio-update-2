import { PostHogProvider } from "@/components/PostHogProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ahmed Tahir Shekhani · Software Engineer",
  description:
    "Portfolio of Ahmed Tahir Shekhani, a software engineer in Frankfurt building Python services, APIs, Kubernetes platforms, and TypeScript interfaces.",
  keywords:
    "Ahmed Tahir Shekhani, Software Engineer, Python, TypeScript, Kubernetes, Frankfurt, Portfolio",
  authors: [{ name: "Ahmed Tahir Shekhani" }],
  openGraph: {
    title: "Ahmed Tahir Shekhani · Software Engineer",
    description:
      "Software engineer in Frankfurt. Python services, APIs, Kubernetes, TypeScript, and applied AI.",
    type: "website",
    url: "https://ahmedtahir.me",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={jakarta.className}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`}
        </Script>
        <PostHogProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </PostHogProvider>
      </body>
    </html>
  );
}
