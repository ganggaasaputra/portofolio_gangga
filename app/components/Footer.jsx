import logo from "@/assets/logo.png";
import logoDark from "@/assets/logo_dark.png";
import mailIcon from "@/assets/mail_icon.png";
import mailIconDark from "@/assets/mail_icon_dark.png";
import { contact, socialLinks } from "@/data/profile";
import ThemeImage from "./ThemeImage";

const Footer = () => (
  <footer className="mt-20">
    <div className="flex flex-col items-center gap-1">
      <ThemeImage
        light={logo}
        dark={logoDark}
        alt="Gangga logo"
        className="w-36 mb-2"
      />
      <a
        href={`mailto:${contact.email}`}
        className="inline-flex items-center gap-2 hover:underline underline-offset-4"
      >
        <ThemeImage light={mailIcon} dark={mailIconDark} className="w-6" />
        {contact.email}
      </a>
      <a
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp at ${contact.phone}`}
        className="inline-flex items-center gap-2 hover:underline underline-offset-4"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="currentColor"
          className="h-5 w-5 shrink-0 text-[#25D366]"
        >
          <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
        </svg>
        {contact.phone}
      </a>
    </div>

    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center border-t border-gray-400 mx-[6%] sm:mx-[10%] mt-12 py-6 dark:border-white/50 dark:text-white/80">
      <p>© 2026 Gangga Aditya Saputra. All rights reserved.</p>
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 md:shrink-0">
        {socialLinks.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline underline-offset-4"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
