import { Shield, Users, Smartphone, Banknote } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const WhatIsMitraSection = () => {
  const { content } = useContent();

  const whatIsMitra = content?.whatIsMitra || {
    badge: 'Apa itu Mitra?',
    title: 'Bergabunglah Menjadi Mitra TitipSini',
    description1: 'Mitra TitipSini adalah individu atau bisnis yang menyediakan layanan penitipan barang melalui platform kami.',
    description2: 'Dengan bergabung sebagai mitra, Anda dapat memperluas jangkauan bisnis Anda dan mendapatkan penghasilan tambahan yang menarik.',
    features: [
      {
        title: 'Terjamin Aman',
        description: 'Platform kami menjamin keamanan transaksi dan perlindungan untuk mitra'
      },
      {
        title: 'Pelanggan Siap',
        description: 'Akses ke ribuan pelanggan yang membutuhkan layanan penitipan'
      },
      {
        title: 'Kelola Mudah',
        description: 'Dashboard intuitif untuk mengelola bisnis penitipan Anda'
      },
      {
        title: 'Bayaran Cepat',
        description: 'Pencairan dana setiap minggu tanpa biaya tersembunyi'
      }
    ]
  };

  const iconMap: Record<string, React.ReactNode> = {
    "Terjamin Aman": <Shield className="w-6 h-6 text-primary" />,
    "Pelanggan Siap": <Users className="w-6 h-6 text-primary" />,
    "Kelola Mudah": <Smartphone className="w-6 h-6 text-primary" />,
    "Bayaran Cepat": <Banknote className="w-6 h-6 text-primary" />,
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              {whatIsMitra.badge}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              {whatIsMitra.title}
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {whatIsMitra.description1}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {whatIsMitra.description2}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {whatIsMitra.features.map((feature, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-xl card-shadow border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                  {iconMap[feature.title] || <Shield className="w-6 h-6 text-primary" />}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsMitraSection;
