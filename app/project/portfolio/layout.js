import { createMetadata } from "../../seo";

export const metadata = createMetadata({
  title: "Modern Developer Portfolio",
  description:
    "Case study of a responsive developer portfolio with dark mode, scroll animations, and a working contact form, built with Next.js, Tailwind CSS, and Motion.",
  path: "/project/portfolio",
});

export default function PortfolioLayout({ children }) {
  return children;
}
