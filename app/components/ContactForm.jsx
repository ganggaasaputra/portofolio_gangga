"use client";
import Image from "next/image";
import { useState } from "react";
import rightArrowWhite from "@/assets/right-arrow-white.png";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const failureMessage =
  "Failed to send your message. Please try again or contact me by email.";
const fieldStyle =
  "w-full p-3 border-[0.5px] border-gray-400 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/90";

const sendMessage = async (formData) => {
  if (!accessKey) throw new Error("NEXT_PUBLIC_WEB3FORMS_KEY is not set");
  formData.append("access_key", accessKey);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData,
    signal: AbortSignal.timeout(20000),
  });
  const data = await response.json();

  if (!data.success) throw new Error(data.message);
};

const ContactForm = () => {
  const [status, setStatus] = useState("idle");
  const isSending = status === "sending";

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    setStatus("sending");

    try {
      await sendMessage(new FormData(form));
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form error", error);
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Jebakan bot: tidak terlihat pengunjung, pesan ditolak jika tercentang */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <input
          type="text"
          name="name"
          aria-label="Your name"
          placeholder="Enter your name"
          autoComplete="name"
          maxLength={100}
          required
          className={fieldStyle}
        />
        <input
          type="email"
          name="email"
          aria-label="Your email"
          placeholder="Enter your email"
          autoComplete="email"
          maxLength={254}
          required
          className={fieldStyle}
        />
      </div>
      <textarea
        name="message"
        aria-label="Your message"
        placeholder="Enter your message"
        rows={6}
        maxLength={5000}
        required
        className={`${fieldStyle} mb-6`}
      />

      <button
        type="submit"
        disabled={isSending}
        className="mx-auto flex items-center gap-2 py-3 px-8 rounded-full bg-black/80 text-white duration-300 cursor-pointer hover:bg-black disabled:opacity-60 disabled:cursor-not-allowed dark:bg-transparent dark:border-[0.5px] dark:hover:bg-darkHover"
      >
        {isSending ? "Sending..." : "Send Message"}
        <Image src={rightArrowWhite} alt="" className="w-4" />
      </button>

      <p role="status" className="mt-4 min-h-8 text-center">
        {status === "sent" && (
          <span className="text-green-700 dark:text-green-400">
            Thank you! Your message has been sent.
          </span>
        )}
        {status === "failed" && (
          <span className="text-red-700 dark:text-red-400">
            {failureMessage}
          </span>
        )}
      </p>
    </form>
  );
};

export default ContactForm;
