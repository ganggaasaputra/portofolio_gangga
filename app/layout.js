import { Ovo } from "next/font/google";
import profileImage from "@/assets/profile-img.png";
import { createMetadata, siteName, siteUrl } from "./seo";
import "./globals.css";

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--next-ovo",
});

const title = "Gangga Aditya Saputra | Software Developer";
const description =
  "Portfolio of Gangga Aditya Saputra, a software developer based in Gresik, Indonesia, building web applications with REST APIs and relational databases.";

export const metadata = {
  ...createMetadata({ title, description, path: "/" }),
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${siteName}` },
  authors: [{ name: siteName, url: siteUrl }],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: siteName,
      url: siteUrl,
      image: `${siteUrl}${profileImage.src}`,
      jobTitle: "Software Developer",
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Gresik",
        addressRegion: "East Java",
        addressCountry: "ID",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Muhammadiyah Gresik",
      },
      knowsAbout: [
        "Next.js",
        "React.js",
        "Node.js",
        "REST API",
        "PostgreSQL",
        "MySQL",
      ],
      sameAs: [
        "https://github.com/GanggaaSaputra",
        "https://www.linkedin.com/in/gangga-aditya-saputra",
        "https://www.instagram.com/gnggsptr_/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      inLanguage: "en",
      author: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Default mode terang. Mode gelap hanya jika pengunjung pernah memilihnya;
            dipasang sebelum halaman tampil supaya layar tidak berkedip. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('theme-choice') === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`${ovo.variable} font-ovo antialiased leading-8 overflow-x-hidden dark:bg-darkTheme dark:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
