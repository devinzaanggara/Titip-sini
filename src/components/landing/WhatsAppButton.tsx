import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    const message = encodeURIComponent("Halo, saya tertarik untuk menjadi Mitra Titipsini. Bisa dijelaskan lebih lanjut?");
    window.open(`https://wa.me/6281234567890?text=${message}`, "_blank");
  };

  return (
    <button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[hsl(142_70%_45%)] text-white shadow-lg hover:shadow-xl hover:scale-110 flex items-center justify-center transition-all duration-300 group"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-3 px-3 py-2 rounded-lg bg-foreground text-background text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Chat via WhatsApp
      </span>
    </button>
  );
};

export default WhatsAppButton;
