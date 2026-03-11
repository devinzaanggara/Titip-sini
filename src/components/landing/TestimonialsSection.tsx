import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Budi Santoso",
      location: "Jakarta Selatan",
      avatar: "BS",
      rating: 5,
      text: "Awalnya ragu, tapi setelah bergabung penghasilan tambahan saya bisa mencapai 3 juta per bulan hanya dari garasi rumah!",
      service: "Penitipan Motor",
    },
    {
      name: "Siti Rahayu",
      location: "Surabaya",
      avatar: "SR",
      rating: 5,
      text: "Proses pendaftarannya mudah banget. Tim Titipsini sangat membantu dan responsif. Sangat recommended!",
      service: "Penitipan Mobil",
    },
    {
      name: "Ahmad Fauzi",
      location: "Bandung",
      avatar: "AF",
      rating: 5,
      text: "Saya pensiunan dan punya gudang kosong. Sekarang jadi sumber penghasilan yang lumayan tanpa perlu kerja keras.",
      service: "Penitipan Barang",
    },
  ];

  return (
    <section id="testimoni" className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimoni</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Apa Kata Mitra Kami
          </h2>
          <p className="text-lg text-muted-foreground">
            Dengarkan langsung pengalaman dari mitra-mitra yang sudah bergabung
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-2xl card-shadow border border-border relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/10" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center text-primary-foreground font-bold text-lg">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-foreground mb-4 leading-relaxed">"{testimonial.text}"</p>

              <div className="inline-block px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium">
                {testimonial.service}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
