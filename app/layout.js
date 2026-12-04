import { Outfit } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://writely-7854.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Writely | Stories, Ideas & Inspiration",
    template: "%s | Writely",
  },

  description:
    "Discover inspiring stories, insightful articles, technology, lifestyle, business, and fresh ideas on Writely. Read, learn, and explore content that matters.",

  applicationName: "Writely",

  keywords: [
    "Writely",
    "blog",
    "online blog",
    "technology",
    "lifestyle",
    "business",
    "inspiration",
    "articles",
    "knowledge",
    "latest blogs",
  ],

  authors: [{ name: "Writely" }],
  creator: "Writely",
  publisher: "Writely",

  // Google Search Console Verification
  verification: {
    google: "EiukysMHlQPJqVAQOyRyqemzmRtFEJBQbQQwPcedyyM",
  },

  // Browser Tab Favicon
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },

  alternates: {
    canonical: "/",
  },

  // Facebook and other social sharing previews
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Writely",
    title: "Writely | Stories, Ideas & Inspiration",
    description:
      "Explore fresh perspectives, inspiring stories, and insightful articles on Writely.",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "Writely Logo",
      },
    ],
  },

  // Twitter / X sharing previews
  twitter: {
    card: "summary",
    title: "Writely | Stories, Ideas & Inspiration",
    description:
      "Discover inspiring stories, insightful articles, and fresh ideas on Writely.",
    images: ["/icon.png"],
  },

  // Search engine indexing
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "blog",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}

        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  );
}