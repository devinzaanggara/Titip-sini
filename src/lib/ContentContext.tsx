import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ContentData {
  hero: {
    badge: string;
    title: string;
    description: string;
    button1: string;
    button2: string;
    features: string[];
    stats: {
      number: string;
      label: string;
    };
    rating: string;
  };
  problem: {
    title: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  whatIsMitra: {
    badge: string;
    title: string;
    description1: string;
    description2: string;
    features: {
      title: string;
      description: string;
    }[];
  };
  services: {
    badge: string;
    title: string;
    services: {
      title: string;
      description: string;
      popular: boolean;
    }[];
  };
  benefits: {
    badge: string;
    title: string;
    subtitle: string;
    benefits: {
      title: string;
      description: string;
    }[];
  };
  revenueShare: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    features: string[];
    percentage: string;
    percentageLabel: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    plans: {
      name: string;
      price: string;
      period: string;
      description: string;
      features: string[];
    }[];
  };
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    testimonials: {
      name: string;
      role: string;
      company: string;
      content: string;
    }[];
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    buttons: {
      text: string;
      url: string;
    }[];
  };
}

const defaultContent: ContentData = {
  hero: {
    badge: "Peluang Penghasilan Tambahan",
    title: "Ubah Ruang Kosong Jadi Sumber Penghasilan",
    description: "Bergabunglah sebagai Mitra Titipsini dan dapatkan penghasilan tambahan dengan menyediakan tempat penitipan motor, mobil, tas, dan barang pribadi.",
    button1: "Daftar Jadi Mitra",
    button2: "Pelajari Lebih Lanjut",
    features: [
      "Tanpa biaya bulanan",
      "Bagi hasil transparan",
      "Support 24/7"
    ],
    stats: {
      number: "500+",
      label: "Mitra Aktif"
    },
    rating: "⭐ Rating 4.9/5"
  },
  problem: {
    title: "Punya Ruang Kosong di Rumah?",
    subtitle: "Banyak orang memiliki garasi, gudang, atau ruang kosong yang tidak terpakai. Sayang sekali jika dibiarkan begitu saja!",
    cards: [
      {
        title: "Masalah",
        description: "Garasi atau ruang kosong hanya jadi tempat penumpukan barang tidak terpakai dan tidak menghasilkan apapun."
      },
      {
        title: "Peluang",
        description: "Banyak orang butuh tempat penitipan motor, mobil, atau barang saat bepergian, bekerja, atau liburan."
      },
      {
        title: "Solusi Titipsini",
        description: "Jadikan ruang kosong Anda sebagai tempat penitipan dan dapatkan penghasilan tambahan setiap bulan!"
      }
    ]
  },
  whatIsMitra: {
    badge: "Tentang Program",
    title: "Apa itu Mitra Titipsini?",
    description1: "Mitra Titipsini adalah individu atau pemilik usaha yang menyediakan ruang kosong untuk layanan penitipan barang. Anda akan terhubung dengan pelanggan yang membutuhkan tempat aman untuk menitipkan kendaraan atau barang mereka.",
    description2: "Dengan menjadi mitra, Anda tidak perlu repot mencari pelanggan sendiri. Titipsini akan menghubungkan Anda dengan pelanggan dan menangani semua urusan teknis.",
    features: [
      {
        title: "Terjamin Aman",
        description: "Dilengkapi asuransi dan jaminan keamanan untuk mitra"
      },
      {
        title: "Pelanggan Siap",
        description: "Tidak perlu cari pelanggan, kami yang menghubungkan"
      },
      {
        title: "Kelola Mudah",
        description: "Aplikasi sederhana untuk kelola penitipan"
      },
      {
        title: "Bayaran Cepat",
        description: "Pembayaran langsung ke rekening Anda"
      }
    ]
  },
  services: {
    badge: "Jenis Layanan",
    title: "Layanan Penitipan yang Bisa Anda Tangani",
    services: [
      {
        title: "Motor",
        description: "Penitipan motor harian, mingguan, atau bulanan",
        popular: true
      },
      {
        title: "Mobil",
        description: "Penitipan mobil dengan pengawasan 24 jam",
        popular: true
      },
      {
        title: "Tas & Koper",
        description: "Penitipan tas dan koper traveler",
        popular: false
      },
      {
        title: "Barang Pribadi",
        description: "Penitipan barang-barang personal",
        popular: false
      },
      {
        title: "Belanjaan",
        description: "Titip belanjaan sementara saat beraktivitas",
        popular: false
      },
      {
        title: "Dokumen & Arsip",
        description: "Penyimpanan dokumen dan arsip penting",
        popular: false
      }
    ]
  },
  benefits: {
    badge: "Keuntungan",
    title: "Keuntungan Menjadi Mitra",
    subtitle: "Nikmati berbagai keuntungan eksklusif sebagai bagian dari keluarga Titipsini",
    benefits: [
      {
        title: "Penghasilan Tambahan",
        description: "Dapatkan penghasilan pasif dari ruang kosong yang tidak terpakai"
      },
      {
        title: "Fleksibel",
        description: "Atur sendiri waktu dan kapasitas penitipan sesuai keinginan Anda"
      },
      {
        title: "Dukungan 24/7",
        description: "Tim support kami siap membantu Anda kapanpun dibutuhkan"
      },
      {
        title: "Potensi Berkembang",
        description: "Semakin aktif, semakin banyak pelanggan yang akan datang"
      },
      {
        title: "Perlindungan Asuransi",
        description: "Barang pelanggan dilindungi asuransi, mitra lebih tenang"
      },
      {
        title: "Bonus & Reward",
        description: "Dapatkan bonus untuk setiap pencapaian dan referensi mitra baru"
      }
    ]
  },
  revenueShare: {
    badge: "Sistem Bagi Hasil",
    title: "Bagi Hasil yang Transparan & Menguntungkan",
    subtitle: "Kami percaya pada transparansi penuh. Anda akan mengetahui persis berapa yang akan Anda dapatkan dari setiap transaksi penitipan.",
    description: "Kami percaya pada transparansi penuh. Anda akan mengetahui persis berapa yang akan Anda dapatkan dari setiap transaksi penitipan.",
    features: [
      "Pembagian jelas: 70% untuk mitra, 30% untuk platform",
      "Pencairan dana setiap minggu",
      "Laporan transaksi detail dan real-time",
      "Tidak ada potongan tersembunyi"
    ],
    percentage: "70%",
    percentageLabel: "Untuk Mitra"
  },
  pricing: {
    badge: "Biaya Pendaftaran",
    title: "Investasi Sekali, Untung Selamanya",
    subtitle: "Cukup bayar sekali untuk bergabung. Tanpa biaya bulanan, tanpa biaya tersembunyi.",
    plans: [
      {
        name: "Paket Premium",
        price: "Rp 250.000",
        period: "sekali bayar",
        description: "Paket lengkap untuk memulai bisnis penitipan",
        features: [
          "Akses selamanya ke platform Titipsini",
          "Pelatihan dan panduan lengkap",
          "Materi promosi digital",
          "Dukungan tim 24/7",
          "Asuransi perlindungan barang",
          "Dashboard kelola penitipan"
        ]
      }
    ]
  },
  howItWorks: {
    badge: "Cara Kerja",
    title: "Alur Pendaftaran Mitra",
    subtitle: "Proses mudah dan cepat untuk mulai menghasilkan dari ruang kosong Anda",
    steps: [
      {
        title: "Daftar Online",
        description: "Isi formulir pendaftaran dengan data diri dan informasi ruang yang tersedia"
      },
      {
        title: "Verifikasi",
        description: "Tim kami akan memverifikasi data dan lokasi Anda dalam 1-2 hari kerja"
      },
      {
        title: "Mulai Terima Penitipan",
        description: "Setelah disetujui, Anda siap menerima pelanggan pertama Anda"
      },
      {
        title: "Terima Pembayaran",
        description: "Pembayaran otomatis masuk ke rekening Anda setiap minggu"
      }
    ]
  },
  testimonials: {
    badge: "Testimoni",
    title: "Apa Kata Mitra Kami",
    subtitle: "Dengarkan langsung pengalaman dari mitra-mitra yang sudah bergabung",
    testimonials: [
      {
        name: "Budi Santoso",
        role: "Mitra Penitipan Motor",
        company: "Jakarta Selatan",
        content: "Awalnya ragu, tapi setelah bergabung penghasilan tambahan saya bisa mencapai 3 juta per bulan hanya dari garasi rumah!"
      },
      {
        name: "Siti Rahayu",
        role: "Mitra Penitipan Mobil",
        company: "Surabaya",
        content: "Proses pendaftarannya mudah banget. Tim Titipsini sangat membantu dan responsif. Sangat recommended!"
      },
      {
        name: "Ahmad Fauzi",
        role: "Mitra Penitipan Barang",
        company: "Bandung",
        content: "Saya pensiunan dan punya gudang kosong. Sekarang jadi sumber penghasilan yang lumayan tanpa perlu kerja keras."
      }
    ]
  },
  cta: {
    badge: "Ayo Mulai",
    title: "Siap Mulai Menghasilkan dari Ruang Kosong?",
    subtitle: "Jangan biarkan ruang kosong Anda sia-sia. Bergabunglah dengan ratusan mitra yang sudah sukses bersama Titipsini!",
    buttons: [
      {
        text: "Daftar Jadi Mitra",
        url: "#daftar"
      },
      {
        text: "Chat via WhatsApp",
        url: "https://wa.me/6281234567890"
      }
    ]
  }
};

interface ContentContextType {
  content: ContentData;
  updateContent: (section: keyof ContentData, data: any) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<ContentData>(defaultContent);

  useEffect(() => {
    const saved = localStorage.getItem('demoContent');
    if (saved) {
      setContent(JSON.parse(saved));
    }
  }, []);

  const updateContent = (section: keyof ContentData, data: any) => {
    const newContent = { ...content, [section]: { ...content[section], ...data } };
    setContent(newContent);
    localStorage.setItem('demoContent', JSON.stringify(newContent));
  };

  return (
    <ContentContext.Provider value={{ content, updateContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};