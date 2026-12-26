import ProjectGallery from "@/app/components/project/ProjectGallery";
import ProjectPage, {
  FeatureList,
  ProjectHeading,
} from "@/app/components/project/ProjectPage";
import { createMetadata } from "@/app/seo";

const title = "Modern Developer Portfolio";

export const metadata = createMetadata({
  title,
  description:
    "Case study of a responsive developer portfolio with dark mode, scroll animations, and a working contact form, built with Next.js, Tailwind CSS, and Motion.",
  path: "/project/portfolio",
});

// Tampilan terbaru setiap bagian website
const images = [
  {
    src: "/portfolio-home.png",
    title: "Home",
    caption: "Introduction with quick links to contact and resume",
  },
  {
    src: "/portfolio-about-me.png",
    title: "About",
    caption: "Profile, tech stack, education, and tools",
  },
  {
    src: "/portfolio-certifications.png",
    title: "Certifications",
    caption: "Credentials with a viewer for the full documents",
  },
  {
    src: "/portfolio-experience.png",
    title: "Experience",
    caption: "Work and organizational experience side by side",
  },
  {
    src: "/portfolio-publication.png",
    title: "Publications",
    caption: "Research article and undergraduate thesis",
  },
  {
    src: "/portfolio-project-list.png",
    title: "Projects",
    caption: "Case studies, each with its own detail page",
  },
  {
    src: "/portfolio-contact.png",
    title: "Contact",
    caption: "Message form connected to Web3Forms",
  },
];

const features = [
  "Light and dark mode, with light as the default and the visitor's choice remembered.",
  "Project case studies, each with its own page and swipeable image gallery.",
  "Certificate viewer that shows the full documents in a dialog.",
  "Contact form powered by Web3Forms, with spam protection and clear sending and error states.",
  "Search and social metadata: page titles and descriptions, preview images, sitemap, and structured data.",
  "Security headers, including a Content Security Policy.",
  "Responsive layout for phones, tablets, and desktops, with animations that respect the reduced motion setting.",
  "Automatic deployment from GitHub to Vercel.",
];

const details = [
  { label: "Type", value: "Personal Website" },
  { label: "Client", value: "Independent Project" },
  { label: "Role", value: "Software Developer" },
];

export default function PortfolioProject() {
  return (
    <ProjectPage
      title={title}
      intro="A highly interactive and responsive personal portfolio website built to showcase my skills in modern web development, featuring seamless animations, dark mode persistence, and direct contact integration."
      gallery={
        <ProjectGallery
          images={images}
          frameClassName="aspect-[3032/1640] bg-gray-200 dark:bg-gray-800"
        />
      }
      tags={[
        "Next.js 16",
        "React 19",
        "Tailwind CSS 4",
        "Motion",
        "Web3Forms",
        "Vercel",
      ]}
      details={details}
      repository="https://github.com/GanggaaSaputra/portofolio_gangga"
    >
      <ProjectHeading>Project Overview</ProjectHeading>
      <p>
        This website is my digital resume and a working example of how I build
        for the web. It brings my experience, certifications, publications, and
        project case studies together in one place. It is built with Next.js (App
        Router) and React, styled with Tailwind CSS, and animated with Motion.
        Pages are generated statically to keep loading fast and content easy for
        search engines to read.
      </p>

      <ProjectHeading>Key Features</ProjectHeading>
      <FeatureList items={features} />
    </ProjectPage>
  );
}
