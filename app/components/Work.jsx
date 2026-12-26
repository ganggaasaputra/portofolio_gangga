import Image from "next/image";
import Link from "next/link";
import sendIcon from "@/assets/send-icon.png";
import { projects } from "@/data/projects";
import Reveal from "./Reveal";
import Section from "./Section";

const Work = () => (
  <Section
    id="work"
    eyebrow="My Project"
    title="My Latest Project"
    description="Explore my latest multidisciplinary projects. This portfolio highlights my ability to bridge technical and creative domains."
  >
    <Reveal
      delay={0.2}
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 my-12"
    >
      {projects.map(({ title, category, image, path }) => (
        <Link
          key={path}
          href={path}
          className="group relative aspect-square rounded-lg duration-300 hover:scale-105"
        >
          {/* alt kosong: judul proyek sudah tertulis di kartu */}
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1280px) 20vw, (min-width: 640px) 38vw, 88vw"
            className="object-cover rounded-lg"
          />
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-10/12 px-5 sm:max-md:w-11/12 sm:max-md:px-4 xl:max-2xl:w-11/12 xl:max-2xl:px-4 py-3 flex items-center justify-between gap-3 rounded-md bg-white text-black duration-500 group-hover:bottom-7">
            <div>
              <h3 className="font-semibold leading-6">{title}</h3>
              <p className="text-sm text-gray-700">{category}</p>
            </div>
            <div className="shrink-0 border rounded-full border-black w-9 aspect-square flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition">
              <Image src={sendIcon} alt="" className="w-5" />
            </div>
          </div>
        </Link>
      ))}
    </Reveal>
  </Section>
);

export default Work;
