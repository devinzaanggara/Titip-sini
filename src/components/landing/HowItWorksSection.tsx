import { ClipboardCheck, Search, Handshake, Wallet } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: ClipboardCheck,
      step: "01",
      title: "Daftar Online",
      description: "Isi formulir pendaftaran dengan data diri dan informasi ruang yang tersedia",
    },
    {
      icon: Search,
      step: "02",
      title: "Verifikasi",
      description: "Tim kami akan memverifikasi data dan lokasi Anda dalam 1-2 hari kerja",
    },
    {
      icon: Handshake,
      step: "03",
      title: "Mulai Terima Penitipan",
      description: "Setelah disetujui, Anda siap menerima pelanggan pertama Anda",
    },
    {
      icon: Wallet,
      step: "04",
      title: "Terima Pembayaran",
      description: "Pembayaran otomatis masuk ke rekening Anda setiap minggu",
    },
  ];

  return (
    <section id="cara-kerja" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Cara Kerja</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Alur Pendaftaran Mitra
          </h2>
          <p className="text-lg text-muted-foreground">
            Proses mudah dan cepat untuk mulai menghasilkan dari ruang kosong Anda
          </p>
        </div>

        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2"></div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-card p-6 rounded-2xl card-shadow border border-border text-center relative z-10 h-full">
                  <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4 relative">
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground text-sm font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
