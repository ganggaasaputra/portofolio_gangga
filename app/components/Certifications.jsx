"use client";
import Image from "next/image";
import { useState } from "react";
import rightArrow from "@/assets/right-arrow.png";
import { certifications } from "@/data/certifications";
import CertificateDialog from "./CertificateDialog";
import Reveal from "./Reveal";
import Section from "./Section";

const Certifications = () => {
  const [selected, setSelected] = useState(null);

  return (
    <Section
      id="certifications"
      eyebrow="My Credentials"
      title="Licenses & Certifications"
      description="A collection of my academic and professional credentials, including a D1 English Language Program and TOEFL-equivalent English proficiency certification from Universitas Muhammadiyah Gresik, along with four national Digital Talent Scholarship certifications: Associate Data Scientist + Python, Fundamental Assistant Web Developer, Intermediate Assistant Web Developer, and Programming Fundamental."
    >
      <Reveal
        delay={0.2}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12"
      >
        {certifications.map((certificate) => (
          <article
            key={certificate.title}
            className="relative flex flex-col border border-gray-400 rounded-lg p-6 duration-300 hover:scale-[1.03] hover:bg-lightHover dark:hover:bg-darkHover dark:hover:shadow-white"
          >
            {/* Latar selalu putih karena hasil pindai sertifikat berlatar putih */}
            <div className="h-40 rounded-md border border-gray-200 mb-4 bg-white p-2">
              <Image
                src={certificate.pages[0]}
                alt=""
                width={300}
                height={200}
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-lg my-2 font-semibold text-gray-700 dark:text-white">
              {certificate.title}
            </h3>
            <p className="line-clamp-3 mb-5 text-gray-600 text-sm leading-5 dark:text-white/80">
              {certificate.description}
            </p>

            {/* after:inset-0 membuat seluruh kartu bisa diklik */}
            <button
              type="button"
              onClick={() => setSelected(certificate)}
              aria-label={`View details of ${certificate.title}`}
              className="mt-auto flex items-center gap-2 py-1 text-sm font-medium cursor-pointer hover:text-blue-500 after:absolute after:inset-0"
            >
              View Details
              <Image src={rightArrow} alt="" className="w-4 dark:invert" />
            </button>
          </article>
        ))}
      </Reveal>

      {selected && (
        <CertificateDialog
          certificate={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </Section>
  );
};

export default Certifications;
