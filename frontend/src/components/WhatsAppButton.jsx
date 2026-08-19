import React from "react";
import { MessageSquare } from "lucide-react";
import { WHATSAPP_NUMBER } from "../config";

function WhatsAppButton({ message = "Hi, I would like to enquire about your services." }) {
  const encodedText = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 animate-bounce hover:animate-none"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
    >
      {/* WhatsApp SVG Icon */}
      <svg
        className="w-8 h-8 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.6.95 3.498 1.451 5.437 1.452 5.518 0 10.011-4.493 10.015-10.011.002-2.673-1.036-5.186-2.93-7.082-1.895-1.896-4.41-2.936-7.086-2.937-5.522 0-10.015 4.494-10.02 10.013-.001 1.942.503 3.84 1.462 5.428L1.69 20.327l4.957-1.173zM17.477 14.3c-.3-.149-1.77-.874-2.043-.974-.272-.1-.471-.149-.669.149-.198.3-.769.974-.943 1.173-.173.198-.347.223-.647.074-.3-.149-1.267-.467-2.414-1.492-.893-.797-1.496-1.782-1.67-2.08-.174-.3-.019-.462.13-.61.135-.133.3-.347.45-.52.149-.174.198-.298.298-.497.1-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.77-.724 2.017-1.424.248-.699.248-1.299.174-1.424-.075-.124-.272-.198-.57-.347z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
