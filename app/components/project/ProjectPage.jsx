import Link from "next/link";
import Reveal from "../Reveal";

export const ProjectHeading = ({ children }) => (
  <h2 className="text-2xl font-semibold mb-4 border-b pb-2 not-first:mt-10 dark:border-white/20">
    {children}
  </h2>
);

export const FeatureList = ({ items }) => (
  <ul className="list-disc pl-5 space-y-3 leading-7">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const ProjectPage = ({
  title,
  intro,
  gallery,
  tagsTitle = "Technologies Used",
  tags,
  details,
  liveUrl,
  repository,
  children,
}) => (
  <main className="min-h-svh pt-24 pb-20 px-[5%] sm:px-[10%] lg:px-[12%]">
    <div className="mx-auto max-w-[1600px]">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 mb-8 text-gray-600 hover:text-black transition-colors dark:text-gray-400 dark:hover:text-white"
      >
        <span aria-hidden="true">&larr;</span> Back
      </Link>

      <Reveal y={-20} className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl mb-6">{title}</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed dark:text-white/80">
          {intro}
        </p>
      </Reveal>

      <Reveal delay={0.1}>{gallery}</Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 items-start gap-12">
        <Reveal className="lg:col-span-2 text-gray-700 leading-relaxed dark:text-white/80 [&_h2]:text-black dark:[&_h2]:text-white">
          {children}
        </Reveal>

        <Reveal
          delay={0.1}
          className="bg-gray-50 p-6 rounded-xl border border-gray-200 dark:bg-darkHover/30 dark:border-white/10"
        >
          <h2 className="text-xl font-semibold mb-4">{tagsTitle}</h2>
          <ul className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
              <li
                key={tag}
                className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm dark:bg-black/50 dark:border-gray-600"
              >
                {tag}
              </li>
            ))}
          </ul>

          <h2 className="text-xl font-semibold mb-4">Project Details</h2>
          <ul className="space-y-3 text-sm text-gray-700 dark:text-white/80">
            {details.map(({ label, value }) => (
              <li key={label}>
                <strong>{label}:</strong> {value}
              </li>
            ))}
          </ul>

          {(liveUrl || repository) && (
            <div className="mt-8 pt-6 space-y-3 border-t border-gray-200 dark:border-white/10">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 text-center border border-black bg-black text-white rounded-full hover:bg-gray-800 transition dark:border-white dark:bg-white dark:text-black dark:hover:bg-gray-200"
                >
                  Visit Live Site
                </a>
              )}
              {repository && (
                <a
                  href={repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full py-3 text-center border rounded-full transition ${
                    liveUrl
                      ? "border-gray-500 hover:bg-gray-100 dark:border-white/50 dark:hover:bg-darkHover"
                      : "border-black bg-black text-white hover:bg-gray-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-gray-200"
                  }`}
                >
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </div>
  </main>
);

export default ProjectPage;
