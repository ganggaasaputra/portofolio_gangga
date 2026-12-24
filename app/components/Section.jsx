import Reveal from "./Reveal";

const Section = ({ id, eyebrow, title, description, className = "", children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className={`px-[6%] sm:px-[12%] py-10 scroll-mt-20 ${className}`}
  >
    <div className="mx-auto max-w-[1600px]">
      <Reveal y={-20} className="text-center">
        <p className="mb-2 text-lg">{eyebrow}</p>
        <h2 id={`${id}-title`} className="text-4xl sm:text-5xl">
          {title}
        </h2>
        {description && <p className="max-w-2xl mx-auto mt-5">{description}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
