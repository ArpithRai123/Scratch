import { SALES_PHONE_WHATSAPP } from '../config/contact';

const PremiumWhatsAppWidget = () => {
  const message = encodeURIComponent(
    'Hello Mahendra Sales Corp, I am interested in your products and would like to request a quote.'
  );

  return (
    <a
      href={`https://wa.me/${SALES_PHONE_WHATSAPP}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-[100] flex items-center gap-3 rounded-full bg-white p-2 pr-4 shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)] ring-1 ring-slate-200/80 hover:-translate-y-1"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_16px_32px_-18px_rgba(37,211,102,0.75)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217s.232-.002.333-.006c.101-.004.237-.038.371.284.134.322.461 1.127.502 1.21.041.083.068.181.01.3-.058.119-.087.194-.173.298-.087.104-.183.228-.261.32-.088.106-.183.22-.075.405.107.185.476.786 1.021 1.269.702.622 1.292.815 1.478.908.185.094.294.079.404-.047.111-.126.478-.553.606-.743.128-.19.256-.157.424-.094.168.063 1.066.502 1.248.593.183.091.305.137.35.214.045.077.045.445-.099.85z" />
        </svg>
      </span>
      <span className="hidden pr-1 text-sm font-semibold text-slate-700 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
};

export default PremiumWhatsAppWidget;
