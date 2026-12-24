import { organizationalExperience, workExperience } from "@/data/experience";
import Reveal from "./Reveal";
import Section from "./Section";

const Timeline = ({ title, items, delay }) => (
  <Reveal delay={delay}>
    <h3 className="text-2xl mb-6">{title}</h3>
    <div className="border-l-2 border-gray-300 dark:border-white/30 pl-5 flex flex-col gap-8">
      {items.map(({ role, organization, period, points }) => (
        <article key={role} className="relative space-y-3">
          <span
            aria-hidden="true"
            className="absolute -left-[1.6875rem] top-1.5 h-3 w-3 rounded-full bg-gray-600 ring-[3px] ring-white dark:bg-white dark:ring-darkTheme"
          />
          <div>
            <h4 className="text-lg font-semibold">{role}</h4>
            <p className="text-gray-700 dark:text-white/80">{organization}</p>
            <p className="text-sm text-gray-500 dark:text-white/60">{period}</p>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-gray-600 dark:text-white/70">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </Reveal>
);

const Experience = () => (
  <Section id="experience" eyebrow="Career & Community" title="Experience">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
      <Timeline title="Work Experience" items={workExperience} />
      <Timeline
        title="Organizational Experience"
        items={organizationalExperience}
        delay={0.2}
      />
    </div>
  </Section>
);

export default Experience;
