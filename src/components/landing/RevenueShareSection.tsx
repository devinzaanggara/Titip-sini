import { Check, Percent, HandCoins, Calendar } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const RevenueShareSection = () => {
  const { content } = useContent();

  const revenueShare = content?.revenueShare || {
    badge: 'Sistem Bagi Hasil',
    title: 'Bagi Hasil yang Transparan & Menguntungkan',
    subtitle: 'Kami percaya pada transparansi penuh. Anda akan mengetahui persis berapa yang akan Anda dapatkan dari setiap transaksi penitipan.',
    description: 'Kami percaya pada transparansi penuh. Anda akan mengetahui persis berapa yang akan Anda dapatkan dari setiap transaksi penitipan.',
    features: [
      "Pembagian jelas: 70% untuk mitra, 30% untuk platform",
      "Pencairan dana setiap minggu",
      "Laporan transaksi detail dan real-time",
      "Tidak ada potongan tersembunyi"
    ],
    percentage: "70",
    percentageLabel: "Untuk Mitra"
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">{revenueShare.badge}</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              {revenueShare.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {revenueShare.description}
            </p>

            <div className="space-y-4">
              {revenueShare.features.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-secondary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Cards */}
          <div className="space-y-6">
            <div className="bg-card p-6 rounded-2xl card-shadow border border-border">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl gradient-cta-bg flex items-center justify-center">
                  <Percent className="w-7 h-7 text-success-foreground" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">{revenueShare.percentage}%</p>
                  <p className="text-muted-foreground">{revenueShare.percentageLabel}</p>
                </div>
              </div>
              <div className="bg-muted rounded-full h-4 overflow-hidden">
                <div className="h-full gradient-cta-bg" style={{ width: `${revenueShare.percentage}%` }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-5 rounded-xl card-shadow border border-border text-center">
                <HandCoins className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">Rp 2-5 Juta</p>
                <p className="text-sm text-muted-foreground">Potensi/bulan</p>
              </div>
              <div className="bg-card p-5 rounded-xl card-shadow border border-border text-center">
                <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">7 Hari</p>
                <p className="text-sm text-muted-foreground">Siklus Pencairan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RevenueShareSection;
