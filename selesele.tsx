import Image from "next/image";
import { Anton, Caveat } from "next/font/google";

import {
  SiHtml5,
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiPhp,
  SiLaravel,
  SiGit,
  SiPython,
} from "react-icons/si";

import { DiPhotoshop, DiIllustrator } from "react-icons/di";
import { FaFileExcel, FaFileWord } from "react-icons/fa";

// Hapus yang tidak kamu kuasai, tambahkan yang kamu bisa
const skills = [
  { name: "HTML", Icon: SiHtml5 },
  { name: "PHP", Icon: SiPhp },
  { name: "Laravel", Icon: SiLaravel },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "MySQL", Icon: SiMysql },
  { name: "Pyhton", Icon: SiPython},
  { name: "Git", Icon: SiGit },
  { name: "Photoshop", Icon: DiPhotoshop },
  { name: "Illustrator", Icon: DiIllustrator },
  { name: "Excel", Icon: FaFileExcel },
  { name: "Word", Icon: FaFileWord },
];

const anton = Anton({ subsets: ["latin"], weight: "400" });
const caveat = Caveat({ subsets: ["latin"], weight: "700" });

// Ubah isi daftar di bawah sesuai keinginanmu
const navItems = [
  { label: "Beranda", href: "#beranda" },
  { label: "Proyek", href: "#proyek" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

const roles = ["Informatics Graduate", "Web Developer", "Graphic Designer"];

const stats = [
  { value: "5+", label: "Projects" },
  { value: "6", label: "Achievements" },
  { value: "1", label: "Articles" },
];

export default function Home() {
  return (
    <main className="bg-black text-white">
      <section
        id="beranda"
        className="relative flex min-h-screen items-end justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.35),transparent_60%)]"
      >
        {/* Navbar */}
        <nav className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-8 py-5">
          <a href="#beranda" className={`${anton.className} text-2xl tracking-wide`}>
            GH<span className="text-red-500">.</span>
          </a>
          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-neutral-300 transition-colors hover:text-red-500"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Tulisan besar di lapisan belakang */}
        <h1
          className={`${anton.className} absolute inset-x-0 top-[6%] origin-top scale-y-[1.4] select-none whitespace-nowrap bg-gradient-to-b from-red-500 via-red-600 to-red-950 bg-clip-text text-center text-[23vw] leading-none tracking-tight text-transparent drop-shadow-[0_20px_30px_rgba(0,0,0,0.9)]`}
        >
          PORTOFOLIO
        </h1>

        {/* Foto di lapisan depan */}
        <div className="relative z-10 flex h-[98vh] items-end">
          <Image
            src="/geraldo2.png"
            alt="Foto saya"
            width={800}
            height={1000}
            className="h-full w-auto object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.9)]"
          />
        </div>

        {/* Gradasi gelap di bawah supaya foto menyatu dengan latar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-40 bg-gradient-to-t from-black to-transparent" />

        {/* Nama dan gelar di sisi kiri */}
        <div className="absolute bottom-[22%] left-8 z-30">
          <p className={`${caveat.className} text-4xl text-red-400`}>
            Hello, I&apos;m
          </p>
          <p
            className={`${anton.className} text-6xl uppercase leading-none tracking-wide`}
          >
            Geraldo Hosea
            <br />
            Banjarnahor
          </p>
          <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium uppercase tracking-widest text-neutral-300">
            {roles.map((role, i) => (
              <li key={role} className="flex items-center gap-3">
                {i > 0 && <span className="text-red-500">|</span>}
                {role}
              </li>
            ))}
          </ul>
        </div>

        {/* Statistik di sisi kanan bawah */}
        <div className="absolute bottom-[10%] right-8 z-30 flex gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className={`${anton.className} text-5xl leading-none text-red-500`}>
                {stat.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-neutral-300">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
            {/* About Me */}
      <section id="tentang" className="bg-black px-8 py-24 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          {/* Kiri: judul dan data singkat */}
          <div>
            <h2
              className={`${anton.className} text-7xl uppercase leading-[0.9] md:text-9xl`}
            >
              About
              <br />
              Me<span className="text-red-500">.</span>
            </h2>

            <ul className="mt-12 space-y-6">
              {[
                { label: "Kampus", value: "STMIK TIME" },
                { label: "IPK", value: "3.74" },
                { label: "Jurusan", value: "Teknik Informatika" },
                { label: "Alamat", value: "Medan, Sumatera Utara" },
              ].map((item) => (
                <li key={item.label} className="border-l-2 border-red-600 pl-4">
                  <p className="text-xs uppercase tracking-widest text-neutral-500">
                    {item.label}
                  </p>
                  <p className="text-xl font-medium">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Kanan: cerita panjang */}
          <div className="space-y-6 text-lg leading-relaxed text-neutral-300 md:pt-4">
            <p>
              Fresh Graduate S1 Teknik Informatika dari STMIK TIME dengan IPK 3,74. Memiliki dasar di pengembangan web, 
              database, dan keamanan data, serta pengalaman bekerja mandiri, tepat waktu, dan bekerja sama dalam tim dari 
              berbagai pekerjaan lapangan. Ingin berkarier di bidang IT dan terus belajar serta berkontribusi di lingkungan kerja 
              yang profesional.
            </p>
                                  {/* Skills */}
            <div className="pt-3">
              <h3
                className={`${anton.className} text-3xl uppercase tracking-wide text-white`}
              >
                Skills<span className="text-red-500">.</span>
              </h3>
              <ul className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4">
                {skills.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="flex flex-col items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/50 p-4 transition-colors hover:border-red-600"
                  >
                    <Icon className="text-3xl text-neutral-200" />
                    <span className="text-xs text-neutral-400">{name}</span>
                  </li>
                ))}
              </ul>
            </div>           
          </div>
        </div>
      </section>
    </main>
  );
}