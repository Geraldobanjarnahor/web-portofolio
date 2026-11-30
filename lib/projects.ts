export type Project = {
  slug: string; // dipakai di alamat web: /projects/slug-nya
  title: string;
  description: string; 
  details: string[]; 
  tags: string[];
  link: string;
  images: string[]; 
};

export const projects: Project[] = [
  {
    slug: "proyek-satu",
    title: "Web Digital Signature (RSA dan SHA-256) untuk Verifikasi File",
    description: "Sistem web verifikasi dokumen bimbingan skripsi mahasiswa STMIK TIME",
    details: [
      "Membangun aplikasi web verifikasi file terkhusus skripsi mahasiswa STMIK TIME dengan PHP dan Laravel, memakai digital signature untuk menjaga keaslian dan keutuhan data bimbingan.",
      "Dokumen ditandatangani dengan algoritma RSA dan hash SHA-256, lalu data verifikasinya ditanamkan ke QR code. Artikel ilmiah diterima untuk terbit di Journal of Intelligent Computing and Digital Innovation, Vol. 1 No. 3 (2026)",
    ],
    tags: ["PHP", "Laravel", "MySQL", "Tailwind CSS", "JavaScript", "Vite"],
    link: "",
    images: [
        "/projects/web-digitalsign/1.png",   
        "/projects/web-digitalsign/2.png",   
        "/projects/web-digitalsign/3.png",   
        "/projects/web-digitalsign/4.png",   
        "/projects/web-digitalsign/5.png",   
        "/projects/web-digitalsign/6.png",   
        "/projects/web-digitalsign/7.png",   
    ],
  },
    {
    slug: "proyek-dua",
    title: "Stock Management API",
    description:
      "REST API untuk mengelola barang, transaksi stok masuk dan keluar, serta laporan stok, dengan perlindungan API key.",
    details: [
      "Proyek ini adalah backend berbentuk REST API yang mengelola data barang, mencatat transaksi stok masuk dan keluar, dan menampilkan laporan stok terkini.",
      "Setiap transaksi otomatis memperbarui jumlah stok barang di database MySQL. API ini dibangun dengan Laravel dan didokumentasikan lewat koleksi Postman yang berisi seluruh endpoint, sehingga bisa langsung dicoba oleh frontend atau aplikasi mobile.",
    ],
    tags: ["Laravel", "PHP", "MySQL", "REST API", "Postman"],
    link: "https://github.com/Geraldobanjarnahor/stock-management-api",
    images: [
      "/projects/stock-api/api1.png",
      "/projects/stock-api/api2.png",
      "/projects/stock-api/api3.png",
      "/projects/stock-api/api4.png",
    ],
  },
];