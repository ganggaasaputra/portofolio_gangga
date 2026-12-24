import Image from "next/image";
import portrait from "@/assets/user-image.jpg";
import { highlights, tools } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import ThemeImage from "./ThemeImage";

const About = () => (
  <Section id="about" eyebrow="Introduction" title="About Me">
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20 my-12 sm:my-20">
      <Reveal className="w-64 sm:w-80 shrink-0">
        <Image
          src={portrait}
          alt="Gangga Aditya Saputra"
          sizes="(min-width: 640px) 320px, 256px"
          className="w-full rounded-3xl"
        />
      </Reveal>

      <Reveal delay={0.2} className="flex-1">
        <p className="mb-10 max-w-2xl">
          Informatics Engineering graduate with internship experience in
          software development, IT consulting, and network infrastructure.
          Skilled in building business applications with REST APIs and
          relational databases, and able to translate business requirements into
          practical digital solutions. Also experienced in installing fiber
          optic and IP camera networks in line with HSE standards. Adaptable,
          motivated, and eager to build and improve web applications as part of
          a development team.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-6 max-w-2xl">
          {highlights.map(({ icon, iconDark, title, description }) => (
            <li
              key={title}
              className="border-[0.5px] border-gray-400 rounded-xl p-6 duration-500 hover:bg-lightHover hover:-translate-y-1 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50"
            >
              <ThemeImage
                light={icon}
                dark={iconDark}
                className="w-7 h-7 mt-3 object-contain object-left"
              />
              <h3 className="my-4 font-semibold text-gray-700 dark:text-white">
                {title}
              </h3>
              <p className="text-gray-600 text-sm dark:text-white/80">
                {description}
              </p>
            </li>
          ))}
        </ul>

        <h3 className="my-6 text-gray-700 dark:text-white/80">
          Tools & Technologies
        </h3>
        <ul className="flex flex-wrap items-center gap-3 sm:gap-5 max-w-[300px] sm:max-w-[380px]">
          {tools.map(({ name, icon }) => (
            <li
              key={name}
              title={name}
              className="flex items-center justify-center w-12 sm:w-15 aspect-square border border-gray-400 rounded-lg duration-500 hover:-translate-y-1 dark:bg-white/90"
            >
              <Image
                src={icon}
                alt={name}
                className="w-7 sm:w-9 object-contain"
              />
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </Section>
);

export default About;
