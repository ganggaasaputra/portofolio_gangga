import Image from "next/image";
import downloadIcon from "@/assets/download-icon.png";
import handIcon from "@/assets/hand-icon.png";
import profileImage from "@/assets/profile-img.png";
import rightArrowWhite from "@/assets/right-arrow-white.png";
import Reveal from "./Reveal";

const Hero = () => (
  <section className="w-11/12 max-w-3xl text-center mx-auto min-h-svh py-24 flex flex-col items-center justify-center gap-4">
    <Reveal>
      <Image
        src={profileImage}
        alt="Portrait of Gangga Aditya Saputra"
        sizes="128px"
        loading="eager"
        className="rounded-full w-32"
      />
    </Reveal>

    <Reveal delay={0.1} className="mb-3 text-xl md:text-2xl">
      <p>
        Hi, I&apos;m Gangga Aditya Saputra{" "}
        <Image src={handIcon} alt="" className="inline w-6" />
      </p>
    </Reveal>

    <Reveal delay={0.2}>
      <h1 className="text-3xl sm:text-6xl lg:text-[66px]">
        Software Developer Based in Gresik
      </h1>
    </Reveal>

    <Reveal delay={0.3} className="max-w-2xl">
      <p>
        Informatics Engineering graduate building web applications end-to-end,
        from relational databases and REST APIs to user interfaces.
      </p>
    </Reveal>

    <Reveal
      delay={0.4}
      className="flex flex-col sm:flex-row items-center gap-4 mt-4"
    >
      <a
        href="#contact"
        className="px-10 py-3 border border-white rounded-full bg-black text-white flex items-center gap-2 transition hover:bg-black/80 dark:bg-transparent dark:hover:bg-darkHover"
      >
        Contact Me
        <Image src={rightArrowWhite} alt="" className="w-4" />
      </a>
      <a
        href="/ganggaadityasaputra-resume.pdf"
        download
        className="px-10 py-3 border border-gray-500 rounded-full bg-white flex items-center gap-2 transition hover:bg-gray-100 dark:text-black"
      >
        My Resume
        <Image src={downloadIcon} alt="" className="w-4" />
      </a>
    </Reveal>
  </section>
);

export default Hero;
