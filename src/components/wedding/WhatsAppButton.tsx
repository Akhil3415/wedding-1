export function WhatsAppButton() {
  const phone = "9509007144";
  const message = encodeURIComponent("Hello! Regarding Aanya & Arjun's wedding —");
  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 h-12 w-12 sm:h-14 sm:w-14 rounded-full
                 bg-[#25D366] text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)]
                 flex items-center justify-center hover:scale-110 transition"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" aria-hidden>
        <path d="M19.11 17.41c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.6-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.13-.61-1.47-.84-2.02-.22-.53-.45-.45-.61-.46l-.52-.01a1 1 0 00-.72.34c-.25.27-.94.92-.94 2.24s.97 2.6 1.1 2.78c.13.18 1.9 2.9 4.6 4.07.64.27 1.15.43 1.54.55.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.18.16-1.28-.07-.11-.25-.18-.52-.31zM16.04 4.6c-6.27 0-11.36 5.09-11.36 11.36 0 2 .53 3.96 1.53 5.69L4.5 27.5l5.99-1.57a11.31 11.31 0 005.55 1.42h.01c6.27 0 11.36-5.09 11.36-11.36s-5.09-11.36-11.37-11.36z" />
      </svg>
    </a>
  );
}
