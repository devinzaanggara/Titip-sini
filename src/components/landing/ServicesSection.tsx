import {
  Bike,
  Car,
  Briefcase,
  Package,
  ShoppingBag,
  Archive,
} from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const ServicesSection = () => {
  const { content } = useContent();

  const services = content?.services || {
    badge: 'Layanan Penitipan',
    title: 'Beragam Pilihan Layanan Penitipan',
    services: [
      {
        title: 'Motor',
        description: 'Penitipan sepeda motor dengan keamanan maksimal',
        popular: true
      },
      {
        title: 'Mobil',
        description: 'Layanan penitipan kendaraan roda empat'
      },
      {
        title: 'Tas & Koper',
        description: 'Penyimpanan tas dan koper jangka panjang'
      },
      {
        title: 'Barang Pribadi',
        description: 'Penitipan barang pribadi lainnya'
      },
      {
        title: 'Belanjaan',
        description: 'Layanan penitipan belanjaan online'
      },
      {
        title: 'Dokumen & Arsip',
        description: 'Penyimpanan dokumen penting dengan aman'
      }
    ]
  };

  const iconMap: Record<string, React.ReactNode> = {
    Motor: <Bike className="w-7 h-7" />,
    Mobil: <Car className="w-7 h-7" />,
    "Tas & Koper": <Briefcase className="w-7 h-7" />,
    "Barang Pribadi": <Package className="w-7 h-7" />,
    Belanjaan: <ShoppingBag className="w-7 h-7" />,
    "Dokumen & Arsip": <Archive className="w-7 h-7" />,
  };

  return (
    <section id="layanan" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            {services.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            {services.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            Pilih jenis layanan sesuai dengan ruang dan kapasitas yang Anda
            miliki
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.services.map((service, index) => (
            <div
              key={index}
              className={`relative bg-card p-6 rounded-2xl card-shadow border transition-all duration-300 hover:-translate-y-2 ${
                service.popular ? "border-primary" : "border-border hover:border-primary/30"
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full gradient-bg text-primary-foreground text-xs font-semibold">
                  Populer
                </div>
              )}
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  service.popular ? "gradient-bg" : "bg-accent"
                }`}
              >
                <div
                  className={`${
                    service.popular
                      ? "text-primary-foreground"
                      : "text-primary"
                  }`}
                >
                  {iconMap[service.title] || <Bike className="w-7 h-7" />}
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
