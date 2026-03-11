import { Button } from "@/components/ui/button";
import { Check, X, Zap } from "lucide-react";

const PricingSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Biaya Pendaftaran</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Investasi Sekali, Untung Selamanya
          </h2>
          <p className="text-lg text-muted-foreground">
            Cukup bayar sekali untuk bergabung. Tanpa biaya bulanan, tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <div className="relative bg-card rounded-3xl card-shadow border-2 border-primary overflow-hidden">
            {/* Badge */}
            <div className="absolute top-0 right-0 px-6 py-2 gradient-bg text-primary-foreground text-sm font-semibold rounded-bl-2xl">
              <Zap className="w-4 h-4 inline-block mr-1" />
              Penawaran Terbatas
            </div>

            <div className="p-8 pt-12">
              <div className="text-center mb-8">
                <p className="text-muted-foreground line-through text-lg">Rp 500.000</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-extrabold text-foreground">Rp 250.000</span>
                  <span className="text-muted-foreground">sekali bayar</span>
                </div>
                <p className="text-secondary font-semibold mt-2">Hemat 50%!</p>
              </div>

              <div className="space-y-4 mb-8">
                <p className="font-semibold text-foreground mb-4">Apa yang Anda dapatkan:</p>
                {[
                  { included: true, text: "Akses selamanya ke platform Titipsini" },
                  { included: true, text: "Pelatihan dan panduan lengkap" },
                  { included: true, text: "Materi promosi digital" },
                  { included: true, text: "Dukungan tim 24/7" },
                  { included: true, text: "Asuransi perlindungan barang" },
                  { included: true, text: "Dashboard kelola penitipan" },
                  { included: false, text: "Biaya bulanan" },
                  { included: false, text: "Biaya tersembunyi" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {item.included ? (
                      <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-secondary" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center">
                        <X className="w-3 h-3 text-destructive" />
                      </div>
                    )}
                    <span className={item.included ? "text-foreground" : "text-muted-foreground line-through"}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="xl" className="w-full" onClick={() => scrollToSection("daftar")}>
                Daftar Sekarang
              </Button>

              <p className="text-center text-sm text-muted-foreground mt-4">
                Garansi uang kembali 7 hari jika tidak puas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
