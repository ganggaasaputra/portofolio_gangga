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
        className="text-center text-5xl max-[374px]:text-4xl font-ovo"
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
                  East Java
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Sep 2026 - Present
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  [Development] Developed &quot;KawalDeal&quot;, a B2B Sales Pipeline Analytics & Revenue Intelligence application, end-to-end.
                </li>
                <li>
                  [Development] Designed a relational database and a centralized REST API to manage sales pipeline data.
                </li>
                <li>
                  [Development] Built an analytics dashboard to track deal progress and support revenue-related decisions.
                </li>
                <li>
                  [Development] Conducted system testing and security audits to protect client and sales transaction data.
                </li>
                <li>
                  [Consulting] Demonstrated Presenly, a subscription-based
                  application, contributing to the onboarding of 1 corporate
                  client.
                </li>
                <li>
                  [Consulting] Translated client HR requirements into business logic and software solutions.
                </li>
                <li>
                  [Consulting] Provided consultation and implementation support to client management, increasing user adoption by 40%.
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
                  CV. Rozitech Multimedia Indonesia | Gresik, East Java
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Aug 2025 - Oct 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Deployed an IP camera surveillance system for the Leran Village Government, Manyar, installing 12 IP cameras and handling IP address allocation, connectivity testing, and network integration.
                </li>
                <li>
                  Performed fiber optic splicing, cable pulling, and termination (fiber optic and UTP) to support stable LAN/WLAN connectivity.
                </li>
                <li>
                  Configured, maintained, and troubleshot routers, switches, and access points to minimize network downtime.
                </li>
                <li>
                  Prepared topology diagrams and maintenance reports, and coordinated with technical teams during field installations in compliance with Health, Safety, and Environment (HSE) standards.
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
                  Student Executive Board of University of Muhammadiyah Gresik |
                  Gresik, East Java
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Oct 2024 - Sep 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Integrated the BEM WhatsApp hotline with the official website
                  to digitize student feedback management, resolving over 200
                  inquiries and complaints within a 24-hour Service Level
                  Agreement (SLA).
                </li>
                <li>
                  Led digital communication strategies and public campaigns on
                  official social media, increasing online engagement by 35% and
                  delivering important university updates to over 3,000 active
                  students.
                </li>
                <li>
                  Built a centralized information-sharing network for 18 Student
                  Activity Units (UKM) and 37 Department Associations (HMJ),
                  streamlining internal coordination.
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
                  Informatics Engineering Student Association of University of
                  Muhammadiyah Gresik | Gresik, East Java
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Sep 2023 - Oct 2024
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Conducted needs assessments and performance evaluations for
                  over 5 core departmental programs to improve students&apos;
                  academic and technical skills.
                </li>
                <li>
                  Developed training frameworks and Standard Operating
                  Procedures (SOPs) that were officially adopted for over 185
                  Informatics Engineering students.
                </li>
                <li>
                  Audited student service performance indicators and prepared
                  data-driven quarterly evaluation reports to support
                  transparency and board decision-making.
                </li>
                <li>
                  Initiated a mentoring program combining IT skills with
                  professional ethics, mentoring and monitoring the development
                  of over 50 active members.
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
                  Muhammadiyah Student Association (IMM) – University of
                  Muhammadiyah Gresik | Gresik, East Java
                </p>
                <p className="text-sm text-gray-500 dark:text-white/60">
                  Nov 2024 - Oct 2025
                </p>
              </div>
              <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
                <li>
                  Led 6 core divisional programs, engaging over 128 Engineering
                  Faculty students and increasing inter-commissariat
                  participation by 35%.
                </li>
                <li>
                  Managed strategic planning and an operational budget of IDR 12
                  million, achieving 100% of program targets on time with 15%
                  cost savings.
                </li>
                <li>
                  Designed a talent mapping system for over 60 members and sent
                  delegates who won 3 awards in university-level arts and sports
                  competitions.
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