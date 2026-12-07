import React from "react";
import { motion } from "motion/react";

const Experience = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      id="experience"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      <motion.h4
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-center mb-2 text-lg font-ovo"
      >
        Career & Community
      </motion.h4>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-center text-5xl font-ovo"
      >
        Experience
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
        <div>
          <h3 className="text-2xl font-ovo mb-6">Work Experience</h3>
          <div className="border-l-2 border-gray-300 dark:border-white/30 pl-5 flex flex-col gap-8">
            <article className="relative space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
              />
              <div>
                <h4 className="text-lg font-semibold">
                  IT Development &amp; IT Consultant Intern
                </h4>
                <p className="text-gray-700 dark:text-white/80">
                  PT Konsulta Semen Gresik (Semen Indonesia Group) | Gresik,
                  Indonesia
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Sep 2026 - Present
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Developed Presenly, an enterprise attendance application,
                  end-to-end, reducing HR attendance data recapitulation time
                  by 80%.
                </li>
                <li>
                  Designed relational database architectures and built a
                  centralized REST API processing over 200 simultaneous daily
                  attendance transactions while maintaining 85% system uptime.
                </li>
                <li>
                  Improved the administrative dashboard UI/UX, accelerating
                  employee leave and permit approvals by 2x.
                </li>
                <li>
                  Executed system testing and security audits, ensuring 99.9%
                  encryption of user geolocation data and identities in
                  accordance with corporate security standards.
                </li>
                <li>
                  Led B2B technical demonstrations of Presenly and onboarded 2
                  corporate clients.
                </li>
                <li>
                  Mapped client business logic, translating HR operational
                  requirements into scalable software infrastructure solutions.
                </li>
                <li>
                  Provided technical consultation and implementation support to
                  client management, increasing user adoption by 40% during
                  the digitalization transition.
                </li>
              </ul>
            </article>
            <article className="relative space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
              />
              <div>
                <h4 className="text-lg font-semibold">Network Technician Intern</h4>
                <p className="text-gray-700 dark:text-white/80">
                  CV. Rozitech Multimedia Indonesia | Gresik, Indonesia
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Aug 2025 - Oct 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Deployed integrated network security systems at Pemerintahan
                  Desa Leran, Manyar, installing 20 IP cameras and completing IP
                  allocation, connectivity testing, and end-to-end network
                  synchronization.
                </li>
                <li>
                  Applied hands-on fiber optic splicing and installed and
                  terminated fiber optic and UTP cabling to provide stable
                  LAN/WLAN connectivity.
                </li>
                <li>
                  Configured and maintained routers, switches, and access
                  points, and troubleshot issues to minimize network downtime.
                </li>
                <li>
                  Prepared network topology diagrams and maintenance reports,
                  coordinating field installations with technical teams in
                  compliance with HSE standards.
                </li>
              </ul>
            </article>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-ovo mb-6">Organizational Experience</h3>
          <div className="border-l-2 border-gray-300 dark:border-white/30 pl-5 flex flex-col gap-8">
            <article className="relative space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
              />
              <div>
                <h4 className="text-lg font-semibold">
                  Coordinator of Communications and Information
                </h4>
                <p className="text-gray-700 dark:text-white/80">
                  Student Executive Board, University of Muhammadiyah Gresik |
                  Gresik, Indonesia
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Oct 2024 - Sep 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Integrated the BEM WhatsApp Hotline with the official website
                  to digitize student aspiration management, resolving over 200
                  inquiries and complaints within a 24-hour SLA.
                </li>
                <li>
                  Directed digital communication strategies and social media
                  campaigns, increasing online engagement by 35% and sharing
                  university updates with over 3,000 active students.
                </li>
                <li>
                  Coordinated information-sharing for over 18 Student Activity
                  Units (UKM) and 37 Department Associations (HMJ), streamlining
                  workflows and reducing information silos across campus.
                </li>
              </ul>
            </article>

            <article className="relative space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
              />
              <div>
                <h4 className="text-lg font-semibold">
                  Research and Development Officer
                </h4>
                <p className="text-gray-700 dark:text-white/80">
                  Informatics Engineering Student Association, University of
                  Muhammadiyah Gresik | Gresik, Indonesia
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Sep 2023 - Oct 2024
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Assessed needs and evaluated over 5 core departmental
                  programs, contributing to a 35% increase in their effectiveness
                  in developing students&apos; academic and technical skills.
                </li>
                <li>
                  Developed training frameworks and organizational SOPs adopted
                  for over 185 Informatics Engineering students.
                </li>
                <li>
                  Audited student service indicators and prepared quarterly,
                  data-driven evaluation reports, improving decision-making
                  transparency and quality by 40%.
                </li>
                <li>
                  Started a mentoring program combining IT skills and
                  professional ethics, supporting the development of over 50
                  active members.
                </li>
              </ul>
            </article>

            <article className="relative space-y-3">
              <span
                aria-hidden="true"
                className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
              />
              <div>
                <h4 className="text-lg font-semibold">
                  Head of Arts and Sports Division
                </h4>
                <p className="text-gray-700 dark:text-white/80">
                  Muhammadiyah Student Association (IMM), University of
                  Muhammadiyah Gresik | Gresik, Indonesia
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Nov 2024 - Oct 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Led 6 divisional programs, engaging over 128 Engineering
                  Faculty students and increasing inter-commissariat
                  participation by 35%.
                </li>
                <li>
                  Managed strategic planning and an IDR 12 million operating
                  budget, completing all program targets on time while
                  achieving 15% cost efficiency.
                </li>
                <li>
                  Created a talent-mapping system for over 60 members and
                  selected delegates who earned 3 awards in university-level
                  arts and sports competitions.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;