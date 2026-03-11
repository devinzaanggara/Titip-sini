import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const CTASection = () => {
  const { content } = useContent();

  const cta = content?.cta || {
    title: 'Siap Mulai Perjalanan Sukses Anda?',
    subtitle: 'Bergabunglah dengan ribuan mitra yang telah sukses bersama TitipSini',
    buttons: [
      { text: 'Daftar Sekarang' },
      { text: 'Hubungi Kami' }
    ]
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent("Halo, saya tertarik untuk menjadi Mitra Titipsini. Bisa dijelaskan lebih lanjut?");
    window.open(`https://wa.me/6281234567890?text=${message}`, "_blank");
  };

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-bg"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>

      <div className="container mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {cta.title}
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            {cta.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {cta.buttons.map((button, index) => (
              <Button
                key={index}
                variant={index === 0 ? "secondary" : "whatsapp"}
                size="xl"
                onClick={index === 0 ? () => scrollToSection("daftar") : openWhatsApp}
                className={`group ${index === 0 ? "bg-white text-primary hover:bg-white/90" : ""}`}
              >
                {index === 0 ? (
                  <>
                    {button.text}
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-5 h-5" />
                    {button.text}
                  </>
                )}
              </Button>
            ))}
          </div>

          <p className="text-white/70 text-sm mt-8">
            Sudah ada 500+ mitra aktif di seluruh Indonesia
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
