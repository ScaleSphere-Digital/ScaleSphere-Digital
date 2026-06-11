import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/decorative/CustomCursor";
import AuthSessionProvider from "@/components/providers/SessionProvider";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ScaleSphere Digital | Scale Beyond Limits",
    template: "%s | ScaleSphere Digital",
  },
  description:
    "ScaleSphere Digital helps small businesses grow online with professional websites, SEO, social media management, cybersecurity, and IT support — all under one roof.",
  openGraph: {
    title: "ScaleSphere Digital | Scale Beyond Limits",
    description:
      "From visibility to scalability — integrated digital strategies that actually work.",
    images: ["/images/ScaleSphere_Banner.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScaleSphere Digital",
    description: "Scale Beyond Limits",
    images: ["/images/ScaleSphere_Banner.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased bg-navy text-white">
        <AuthSessionProvider>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
