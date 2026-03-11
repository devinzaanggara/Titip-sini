import { Wallet, Clock, HeadphonesIcon, TrendingUp, Shield, Gift } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const BenefitsSection = () => {
  const { content } = useContent();

  const benefits = content?.benefits || {
    badge: 'Keuntungan',
    title: 'Keuntungan Menjadi Mitra',
    subtitle: 'Nikmati berbagai keuntungan eksklusif sebagai bagian dari keluarga Titipsini',
    benefits: [
      {
        title: "Penghasilan Tambahan",
        description: "Dapatkan penghasilan pasif dari ruang kosong yang tidak terpakai",
      },
      {
        title: "Fleksibel",
        description: "Atur sendiri waktu dan kapasitas penitipan sesuai keinginan Anda",
      },
      {
        title: "Dukungan 24/7",
        description: "Tim support kami siap membantu Anda kapanpun dibutuhkan",
      },
      {
        title: "Potensi Berkembang",
        description: "Semakin aktif, semakin banyak pelanggan yang akan datang",
      },
      {
        title: "Perlindungan Asuransi",
        description: "Barang pelanggan dilindungi asuransi, mitra lebih tenang",
      },
      {
        title: "Bonus & Reward",
        description: "Dapatkan bonus untuk setiap pencapaian dan referensi mitra baru",
      }
    ]
  };

  const iconMap: Record<string, React.ReactNode> = {
    "Penghasilan Tambahan": <Wallet className="w-8 h-8" />,
    "Fleksibel": <Clock className="w-8 h-8" />,
    "Dukungan 24/7": <HeadphonesIcon className="w-8 h-8" />,
    "Potensi Berkembang": <TrendingUp className="w-8 h-8" />,
    "Perlindungan Asuransi": <Shield className="w-8 h-8" />,
    "Bonus & Reward": <Gift className="w-8 h-8" />,
  };

  return (
    <section id="keuntungan" className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">{benefits.badge}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            {benefits.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {benefits.subtitle}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.benefits.map((benefit, index) => (
            <div
              key={index}
              className="group text-center p-6"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent group-hover:gradient-bg flex items-center justify-center mx-auto mb-5 transition-all duration-300">
                <div className="text-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {iconMap[benefit.title] || <Wallet className="w-8 h-8" />}
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
