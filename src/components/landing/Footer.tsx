import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
              <span className="font-bold text-xl">Titipsini</span>
            </div>
            <p className="text-background/70 mb-6">
              Platform penitipan barang terpercaya yang menghubungkan pemilik ruang dengan pengguna yang membutuhkan.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Tautan Cepat</h4>
            <ul className="space-y-3">
              {["Tentang Kami", "Cara Kerja", "Keuntungan Mitra", "FAQ", "Blog"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/70 hover:text-background transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Layanan */}
          <div>
            <h4 className="font-bold text-lg mb-4">Layanan</h4>
            <ul className="space-y-3">
              {["Penitipan Motor", "Penitipan Mobil", "Penitipan Tas", "Penitipan Barang", "Gudang Mini"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-background/70 hover:text-background transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Hubungi Kami</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-background/70 mt-0.5 flex-shrink-0" />
                <span className="text-background/70">Jl. Contoh No. 123, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-background/70 flex-shrink-0" />
                <a href="tel:+6281234567890" className="text-background/70 hover:text-background transition-colors">
                  +62 812-3456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-background/70 flex-shrink-0" />
                <a href="mailto:halo@titipsini.com" className="text-background/70 hover:text-background transition-colors">
                  halo@titipsini.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © 2024 Titipsini. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-background/50 hover:text-background text-sm transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="text-background/50 hover:text-background text-sm transition-colors">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
