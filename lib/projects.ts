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
    title: "Web Digital Signature untuk Verifikasi File",
    description: "memakai digital signature (RSA dan SHA-256).",
    details: [
      "Membangun aplikasi web verifikasi bimbingan skripsi mahasiswa STMIK TIME dengan PHP dan Laravel, memakai digital signature (RSA dan SHA-256) untuk menjaga keaslian dan keutuhan data bimbingan.",
      "Artikel ilmiah diterima untuk terbit di Journal of Intelligent Computing and Digital Innovation, Vol. 1 No. 3 (2026)",
    ],
    tags: ["PHP", "Laravel", "Tailwind"],
    link: "",
    images: [
        "/projects/web-digitalsign/halaman-utama.png",       
        "/projects/web-digitalsign/halaman-login.png",       
        "/projects/web-digitalsign/halaman-validasi.png",       
    ],
  },
];