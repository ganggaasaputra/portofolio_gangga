import { publications } from "@/data/publications";
import Reveal from "./Reveal";
import Section from "./Section";

const Publication = () => (
  <Section
    id="publication"
    eyebrow="Research & Publications"
    title="Scientific Publications"
    description="Selected research and academic work exploring practical applications of software engineering, data, and technology."
  >
    <Reveal
      delay={0.2}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12"
    >
      {publications.map(
        ({ type, title, journal, year, description, status, link }) => (
          <article
            key={link}
            className="flex flex-col border border-gray-400 rounded-lg p-6 duration-300 hover:-translate-y-1 hover:bg-lightHover dark:hover:bg-darkHover dark:hover:shadow-white"
          >
            <div className="flex items-center justify-between gap-4 mb-5 text-sm text-gray-600 dark:text-white/70">
              <span className="font-medium">{type}</span>
              <span>{year}</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-white/80">
              {journal}
            </p>
            <p className="mt-5 mb-6 text-sm leading-6 text-gray-600 dark:text-white/80">
              {description}
            </p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 pt-4 border-t border-gray-200 text-sm font-medium dark:border-white/20">
              <span className="text-gray-700 dark:text-white">{status}</span>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View publication: ${title}`}
                className="inline-block py-1 hover:text-blue-500"
              >
                View Publication <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </article>
        ),
      )}
    </Reveal>
  </Section>
);

export default Publication;
