import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">T</span>
          </div>
          <span className="font-bold text-xl text-foreground">Titipsini</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection("keuntungan")} className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Keuntungan
          </button>
          <button onClick={() => scrollToSection("layanan")} className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Layanan
          </button>
          <button onClick={() => scrollToSection("cara-kerja")} className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Cara Kerja
          </button>
          <button onClick={() => scrollToSection("testimoni")} className="text-muted-foreground hover:text-primary transition-colors font-medium">
            Testimoni
          </button>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => scrollToSection("daftar")}>
            Hubungi Kami
          </Button>
          <Button variant="hero" size="sm" onClick={() => scrollToSection("daftar")}>
            Daftar Mitra
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <nav className="container mx-auto py-4 flex flex-col gap-3">
            <button onClick={() => scrollToSection("keuntungan")} className="text-left py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
              Keuntungan
            </button>
            <button onClick={() => scrollToSection("layanan")} className="text-left py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
              Layanan
            </button>
            <button onClick={() => scrollToSection("cara-kerja")} className="text-left py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
              Cara Kerja
            </button>
            <button onClick={() => scrollToSection("testimoni")} className="text-left py-2 text-muted-foreground hover:text-primary transition-colors font-medium">
              Testimoni
            </button>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" onClick={() => scrollToSection("daftar")}>
                Hubungi Kami
              </Button>
              <Button variant="hero" onClick={() => scrollToSection("daftar")}>
                Daftar Mitra
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
