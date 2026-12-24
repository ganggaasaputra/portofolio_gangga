export const siteUrl = "https://ganggaadityasaputra.vercel.app";
export const siteName = "Gangga Aditya Saputra";

export const projectPaths = [
  "/project/sales-forecast",
  "/project/portfolio",
  "/project/design",
];

// openGraph dan twitter diganti utuh oleh segmen anak (tidak digabung),
// jadi setiap halaman harus mengisinya lengkap lewat fungsi ini.
export function createMetadata({ title, description, path }) {
  const socialTitle = path === "/" ? title : `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
