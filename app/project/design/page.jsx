import ProjectGallery from "@/app/components/project/ProjectGallery";
import ProjectPage, { ProjectHeading } from "@/app/components/project/ProjectPage";
import { createMetadata } from "@/app/seo";

const title = "Logo & Brand Identity Design";

export const metadata = createMetadata({
  title,
  description:
    "Graphic design work by Gangga Aditya Saputra, featuring the KKN-48 Bawean emblem with its logo philosophy, color palette, and color variations, made in CorelDRAW.",
  path: "/project/design",
});

// Lima halaman panduan logo KKN-48
const images = [
  {
    src: "/design-emblem.png",
    title: "Emblem",
    caption: "Primary version of the KKN-48 logo",
  },
  {
    src: "/design-philosophy-1.png",
    title: "Logo philosophy",
    caption: "Meaning of the deer, book, and mountains",
  },
  {
    src: "/design-philosophy-2.png",
    title: "Logo philosophy",
    caption: "Meaning of the leaves and text",
  },
  {
    src: "/design-palette.png",
    title: "Color palette",
    caption: "Cream, light blue, and navy, with their meanings",
  },
  {
    src: "/design-variations.png",
    title: "Color variations",
    caption: "Logo on white, cream, black, and navy backgrounds",
  },
];

// Makna diambil dari halaman filosofi logo
const logoElements = [
  {
    name: "Deer",
    meaning:
      "The Bawean deer (Axis kuhlii), an endemic species that stands for uniqueness, strength, and grace.",
  },
  {
    name: "Book",
    meaning: "Progress through knowledge that drives positive change.",
  },
  {
    name: "Mountains",
    meaning: "High goals and the students' drive to achieve real results.",
  },
  {
    name: "Leaves",
    meaning: "Care for nature and a sustainable environment.",
  },
  {
    name: "Text",
    meaning:
      "The program's identity and its responsibility to Sungai Teluk Village.",
  },
];

const palette = [
  { name: "Cream", hex: "#FFFBE7", meaning: "Simplicity and sincerity" },
  { name: "Light blue", hex: "#26619B", meaning: "Hope and optimism" },
  { name: "Navy", hex: "#002365", meaning: "Depth and careful planning" },
];

const details = [
  { label: "Type", value: "Logo & Brand Identity" },
  { label: "Client", value: "KKN-48, Sungai Teluk Village, Bawean" },
  {
    label: "Deliverables",
    value: "Emblem, logo philosophy, color palette, and 4 color variations",
  },
  { label: "Role", value: "Graphic Designer" },
];

export default function DesignProject() {
  return (
    <ProjectPage
      title={title}
      intro="The official emblem of KKN-48, a student community service program in Sungai Teluk Village, Bawean, Gresik. The project covers the logo, the meaning behind each element, the color palette, and color variations."
      gallery={
        // sizes sengaja lebih besar dari ukuran tampil agar teks kecil tetap tajam
        <ProjectGallery
          images={images}
          sizes="(min-width: 768px) 60vw, 120vw"
          frameClassName="aspect-square md:aspect-video bg-[#FFFBE7]"
          imageClassName="object-contain"
        />
      }
      tagsTitle="Tools & Skills"
      tags={["CorelDRAW", "Vector Illustration", "CMYK Print Preparation"]}
      details={details}
    >
      <ProjectHeading>Project Overview</ProjectHeading>
      <p>
        This emblem gives the KKN-48 program an identity rooted in Bawean. A
        Bawean deer stands above lines that form an open book, mountains, and
        leaves, so local character and the purpose of the program are read in a
        single mark. I drew it as a vector in CorelDRAW and documented its
        meaning and colors so that it can be used consistently.
      </p>

      <ProjectHeading>Logo Philosophy</ProjectHeading>
      <ul className="list-disc pl-5 space-y-3 leading-7">
        {logoElements.map(({ name, meaning }) => (
          <li key={name}>
            <strong>{name}:</strong> {meaning}
          </li>
        ))}
      </ul>

      <ProjectHeading>Color Palette</ProjectHeading>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {palette.map(({ name, hex, meaning }) => (
          <li
            key={hex}
            className="rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden"
          >
            <div className="h-20" style={{ backgroundColor: hex }} />
            <div className="p-4 text-sm">
              <strong>{name}</strong> ({hex})
              <br />
              {meaning}
            </div>
          </li>
        ))}
      </ul>
    </ProjectPage>
  );
}
