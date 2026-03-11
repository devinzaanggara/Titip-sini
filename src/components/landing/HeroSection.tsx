import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";
import { useContent } from "@/lib/ContentContext";

const HeroSection = () => {
  const { content } = useContent();

  const hero = content?.hero || {
    badge: 'Platform Terpercaya',
    title: 'TitipSini Solusi Penitipan Modern',
    description: 'Platform digital terdepan untuk layanan penitipan barang yang aman, mudah, dan terpercaya di Indonesia.',
    button1: 'Mulai Sekarang',
    button2: 'Pelajari Lebih Lanjut',
    features: [
      'Aman & Terpercaya',
      'Mudah Digunakan',
      '24/7 Support'
    ],
    stats: {
      number: '10K+',
      label: 'Transaksi Sukses'
    },
    rating: '⭐⭐⭐⭐⭐ 4.9/5'
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 gradient-hero-bg overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              {hero.badge}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 text-foreground">
              {hero.title.split(" ").slice(0, -2).join(" ")} <span className="gradient-text">{hero.title.split(" ").slice(-2).join(" ")}</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              {hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Button variant="hero" size="lg" onClick={() => scrollToSection("daftar")} className="group">
                {hero.button1}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("keuntungan")}>
                {hero.button2}
              </Button>
            </div>

            <div className="flex flex-wrap gap-6">
              {hero.features.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in">
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="Ilustrasi layanan penitipan Titipsini"
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl card-shadow border border-border animate-float z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-cta-bg flex items-center justify-center">
                  <span className="text-success-foreground font-bold">💰</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{hero.stats.number}</p>
                  <p className="text-sm text-muted-foreground">{hero.stats.label}</p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -top-4 -right-4 md:top-8 md:-right-8 bg-card px-4 py-2 rounded-lg card-shadow border border-border animate-float z-20" style={{ animationDelay: "0.5s" }}>
              <p className="text-sm font-semibold text-foreground">{hero.rating}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
