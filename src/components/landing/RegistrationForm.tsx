import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";

const RegistrationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    whatsapp: "",
    kota: "",
    jenisRuang: "",
    pesan: "",
    setuju: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.setuju) {
      toast({
        title: "Persetujuan Diperlukan",
        description: "Mohon centang persetujuan untuk melanjutkan",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Pendaftaran Berhasil! 🎉",
      description: "Tim kami akan menghubungi Anda dalam 1-2 hari kerja",
    });

    setFormData({
      nama: "",
      email: "",
      whatsapp: "",
      kota: "",
      jenisRuang: "",
      pesan: "",
      setuju: false,
    });

    setIsLoading(false);
  };

  return (
    <section id="daftar" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Formulir Pendaftaran</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
              Daftar Jadi Mitra Sekarang
            </h2>
            <p className="text-lg text-muted-foreground">
              Isi formulir di bawah dan tim kami akan segera menghubungi Anda
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-card p-8 rounded-2xl card-shadow border border-border">
            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="nama">Nama Lengkap *</Label>
                <Input
                  id="nama"
                  placeholder="Masukkan nama lengkap"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <Label htmlFor="whatsapp">Nomor WhatsApp *</Label>
                <Input
                  id="whatsapp"
                  placeholder="08xxxxxxxxxx"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kota">Kota/Kabupaten *</Label>
                <Input
                  id="kota"
                  placeholder="Contoh: Jakarta Selatan"
                  value={formData.kota}
                  onChange={(e) => setFormData({ ...formData, kota: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <Label htmlFor="jenisRuang">Jenis Ruang yang Tersedia *</Label>
              <Input
                id="jenisRuang"
                placeholder="Contoh: Garasi, Gudang, Ruko, dll"
                value={formData.jenisRuang}
                onChange={(e) => setFormData({ ...formData, jenisRuang: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2 mb-6">
              <Label htmlFor="pesan">Pesan Tambahan (Opsional)</Label>
              <Textarea
                id="pesan"
                placeholder="Ceritakan lebih detail tentang ruang Anda..."
                value={formData.pesan}
                onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                rows={4}
              />
            </div>

            <div className="flex items-start gap-3 mb-8">
              <Checkbox
                id="setuju"
                checked={formData.setuju}
                onCheckedChange={(checked) => setFormData({ ...formData, setuju: checked as boolean })}
              />
              <Label htmlFor="setuju" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                Saya menyetujui syarat dan ketentuan serta bersedia dihubungi oleh tim Titipsini
              </Label>
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Kirim Pendaftaran
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
