import { Home, TrendingUp, Lightbulb } from "lucide-react";
import { useContent } from "@/lib/ContentContext";

const ProblemSection = () => {
  const { content } = useContent();

  const problem = content?.problem || {
    title: 'Mengapa TitipSini Dibutuhkan?',
    subtitle: 'Memahami tantangan yang dihadapi oleh masyarakat dalam layanan penitipan',
    cards: [
      {
        title: 'Kurangnya Kepercayaan',
        description: 'Banyak orang khawatir dengan keamanan barang yang dititipkan'
      },
      {
        title: 'Sulit Mencari Lokasi',
        description: 'Kesulitan menemukan tempat penitipan yang strategis dan terpercaya'
      },
      {
        title: 'Solusi Modern',
        description: 'TitipSini hadir sebagai platform digital yang menghubungkan kebutuhan penitipan dengan solusi modern'
      }
    ]
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {problem.title}
          </h2>
          <p className="text-lg text-muted-foreground">
            {problem.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problem.cards.map((card, index) => (
            <div
              key={index}
              className={`bg-card p-8 rounded-2xl card-shadow border border-border text-center ${
                index === 2 ? "bg-gradient-to-br from-primary to-secondary" : ""
              } relative overflow-hidden`}
            >
              {index === 2 && (
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-30"></div>
              )}

              <div className={`relative z-10 ${index === 2 ? "z-10" : ""}`}>
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
                    index === 0
                      ? "bg-destructive/10"
                      : index === 1
                      ? "bg-primary/10"
                      : "bg-white/20"
                  }`}
                >
                  {index === 0 && <Home className="w-8 h-8 text-destructive" />}
                  {index === 1 && (
                    <Lightbulb className="w-8 h-8 text-primary" />
                  )}
                  {index === 2 && (
                    <TrendingUp className="w-8 h-8 text-white" />
                  )}
                </div>
                <h3
                  className={`text-xl font-bold mb-3 ${
                    index === 2 ? "text-white" : "text-foreground"
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={
                    index === 2 ? "text-white/90" : "text-muted-foreground"
                  }
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
