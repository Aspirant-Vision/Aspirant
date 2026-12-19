import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PublicShell } from "@/components/layout/public-shell";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B2240",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aspirantvision.com"),
  robots: {
    index: true,
    follow: true,
  },
  title: {
    default: "Aspirant Vision | College Admission Counselling & Fee Comparison India 2027",
    template: "%s | Aspirant Vision",
  },
  description:
    "College admission counselling and fee comparison in India for 2027. Explore verified universities, courses, entrance exams, and placement records across India.",
  alternates: {
    canonical: "https://aspirantvision.com",
  },
  keywords: [
    "college admission counselling and fee comparison india 2027",
    "Aspirant Vision",
    "College Admissions India 2027",
    "Engineering Admissions",
    "MBA PGDM Admissions",
    "Academic Counseling",
  ],
  authors: [{ name: "Aspirant Vision" }],
  openGraph: {
    title: "Aspirant Vision | Find Your Dream College",
    description:
      "Expert admission guidance, NIRF rankings, verified fees & placement analytics for India's leading universities.",
    url: "https://aspirantvision.com",
    siteName: "Aspirant Vision",
    images: [
      {
        url: "/images/hero/students-hero.png",
        width: 1536,
        height: 1024,
        alt: "Aspirant Vision - Empowering Student Academic Success",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/images/logo/monogram.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: "/images/logo/monogram.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${plusJakarta.variable}`} suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PTFLZWG2"
          strategy="lazyOnload"
        />
        <Script id="gtm-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.aspirantvision.com/#organization",
                  name: "Aspirant Vision",
                  url: "https://www.aspirantvision.com/",
                  logo: "https://www.aspirantvision.com/images/logo/monogram.png",
                  email: "info@aspirantvision.com",
                  telephone: "+91 99383 62938",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress:
                      "HIG-86, Lumbini Vihar, Niladri Vihar, Chandrasekharpur",
                    addressLocality: "Bhubaneswar",
                    addressRegion: "Odisha",
                    postalCode: "751021",
                    addressCountry: "IN",
                  },
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+91 99383 62938",
                    email: "info@aspirantvision.com",
                    contactType: "admissions enquiries",
                    areaServed: "IN",
                    availableLanguage: ["English", "Hindi"],
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://www.aspirantvision.com/#website",
                  url: "https://www.aspirantvision.com/",
                  name: "Aspirant Vision",
                  publisher: {
                    "@id": "https://www.aspirantvision.com/#organization",
                  },
                  inLanguage: "en-IN",
                },
                {
                  "@type": "WebPage",
                  "@id": "https://www.aspirantvision.com/#webpage",
                  url: "https://www.aspirantvision.com/",
                  name: "Aspirant Vision | Find Your Dream College",
                  description:
                    "Discover colleges and courses, compare institutions and explore admission guidance with Aspirant Vision.",
                  isPartOf: {
                    "@id": "https://www.aspirantvision.com/#website",
                  },
                  about: {
                    "@id": "https://www.aspirantvision.com/#organization",
                  },
                  publisher: {
                    "@id": "https://www.aspirantvision.com/#organization",
                  },
                  inLanguage: "en-IN",
                },
              ],
            }),
          }}
        />
        {/* Prevent hydration mismatches caused by Chrome autofill and password manager extensions injecting fdprocessedid */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var clean = function(node) {
                  if (node && node.nodeType === 1) {
                    if (node.hasAttribute('fdprocessedid')) {
                      node.removeAttribute('fdprocessedid');
                    }
                    var children = node.querySelectorAll ? node.querySelectorAll('[fdprocessedid]') : [];
                    for (var i = 0; i < children.length; i++) {
                      children[i].removeAttribute('fdprocessedid');
                    }
                  }
                };
                if (typeof MutationObserver !== 'undefined') {
                  var observer = new MutationObserver(function(mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var m = mutations[i];
                      if (m.type === 'attributes' && m.attributeName === 'fdprocessedid') {
                        m.target.removeAttribute('fdprocessedid');
                      } else if (m.type === 'childList') {
                        for (var j = 0; j < m.addedNodes.length; j++) {
                          clean(m.addedNodes[j]);
                        }
                      }
                    }
                  });
                  observer.observe(document.documentElement, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['fdprocessedid']
                  });
                }
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#F7F8FC] text-[#15182D] antialiased flex flex-col selection:bg-red-100 selection:text-red-700" suppressHydrationWarning>
        <PublicShell>{children}</PublicShell>
      </body>
    </html>
  );
}
