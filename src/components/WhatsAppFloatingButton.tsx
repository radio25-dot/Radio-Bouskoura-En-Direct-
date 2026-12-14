const WHATSAPP_NUMBER = '212722192270';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Bonjour Radio Bouskoura, je vous contacte depuis votre site web.'
)}`;

export function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Radio Bouskoura sur WhatsApp (+212 722 192 270)"
      title="Contacter sur WhatsApp : +212 722 192 270"
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/50"
    >
      {/* Official WhatsApp SVG Glyph */}
      <svg
        viewBox="0 0 32 32"
        className="w-8 h-8 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.588 4.456 1.706 6.394L3.1 28.8l6.564-1.722A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.438a10.58 10.58 0 0 1-5.402-1.482l-.388-.23-3.896 1.022 1.04-3.798-.252-.402a10.576 10.576 0 0 1-1.622-5.648c0-5.854 4.764-10.618 10.62-10.618 5.854 0 10.618 4.764 10.618 10.618 0 5.856-4.764 10.62-10.618 10.62zm5.822-7.954c-.318-.16-1.886-.93-2.178-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.24-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.144.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.522-.536-.716-.546-.186-.01-.398-.012-.61-.012-.212 0-.558.08-.85.398-.292.318-1.114 1.09-1.114 2.656s1.14 3.08 1.3 3.292c.16.212 2.244 3.428 5.436 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.886-.77 2.152-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
      </svg>
    </a>
  );
}
