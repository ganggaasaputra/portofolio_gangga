import Image from "next/image";
import { useEffect, useRef } from "react";

// <dialog> bawaan browser sudah mengurus fokus keyboard dan tombol Esc
const CertificateDialog = ({ certificate, onClose }) => {
  const dialogRef = useRef(null);
  const { title, issuer, dateIssued, credentialId, description, pages } =
    certificate;

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  const closeDialog = () => dialogRef.current.close();

  const closeOnBackdrop = (event) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={closeOnBackdrop}
      aria-labelledby="certificate-title"
      className="m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] overflow-hidden rounded-2xl border border-gray-200 bg-white text-inherit shadow-2xl transition duration-300 starting:opacity-0 starting:scale-95 backdrop:bg-black/70 backdrop:backdrop-blur-sm dark:border-gray-700 dark:bg-darkHover"
    >
      <button
        type="button"
        onClick={closeDialog}
        aria-label="Close"
        className="absolute top-4 right-4 z-10 p-2 rounded-full shadow-sm cursor-pointer text-gray-500 bg-white/90 hover:text-red-500 dark:text-white dark:bg-darkHover/90"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          className="w-5 h-5"
        >
          <path d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="flex flex-col md:flex-row max-h-[90dvh] overflow-y-auto md:overflow-hidden">
        <div className="md:w-1/2 md:overflow-y-auto p-6 md:p-10 bg-gray-50 dark:bg-gray-800/50 flex flex-col gap-6">
          {pages.map((page, index) => (
            <Image
              key={page.src}
              src={page}
              alt={`${title}, page ${index + 1}`}
              sizes="(min-width: 1024px) 700px, 100vw"
              className="w-full h-auto shrink-0 rounded-lg border border-gray-200 bg-white shadow-md dark:border-gray-700"
            />
          ))}
        </div>

        <div className="md:w-1/2 md:overflow-y-auto p-6 md:p-10 flex flex-col gap-5">
          <h2 id="certificate-title" className="text-2xl sm:text-3xl md:pr-8">
            {title}
          </h2>
          <div className="flex flex-col gap-2 text-sm wrap-anywhere border-b border-gray-200 dark:border-gray-700 pb-4">
            <p>
              <strong>Issuer:</strong> {issuer}
            </p>
            <p>
              <strong>Date Issued:</strong> {dateIssued}
            </p>
            <p>
              <strong>Credential ID:</strong> {credentialId}
            </p>
          </div>
          <p className="leading-relaxed text-gray-600 dark:text-white/80">
            {description}
          </p>
        </div>
      </div>
    </dialog>
  );
};

export default CertificateDialog;
