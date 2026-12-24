import ContactForm from "./ContactForm";
import Reveal from "./Reveal";
import Section from "./Section";

const Contact = () => (
  <Section
    id="contact"
    eyebrow="Connect With Me"
    title="Get In Touch"
    description="I'd love to hear from you! Whether you have a question, a project idea, or just want to say hi, feel free to drop a message below. I'll get back to you as soon as possible."
    className="bg-[url('/footer-bg-color.png')] bg-no-repeat bg-center bg-size-[90%_auto] dark:bg-none"
  >
    <Reveal delay={0.2} className="max-w-2xl mx-auto mt-12">
      <ContactForm />
    </Reveal>
  </Section>
);

export default Contact;
