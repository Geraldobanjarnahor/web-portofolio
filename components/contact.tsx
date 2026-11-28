import { anton } from "@/lib/fonts";
import {
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";

const email = "aldo.banjarnahor@gmail.com";

const contacts = [
  {
    name: "LinkedIn",
    value: "-",
    //href: "",
    Icon: FaLinkedin,
  },
  {
    name: "GitHub",
    value: "Geraldobanjarnahor",
    href: "https://github.com/geraldobanjarnahor",
    Icon: FaGithub,
  },
  {
    name: "Instagram",
    value: "@gerr.aldoo",
    href: "https://instagram.com/gerr.aldoo",
    Icon: FaInstagram,
  },
];

export default function Contact() {
  return (
    <>
      <section
        id="kontak"
        className="bg-black bg-[radial-gradient(ellipse_at_bottom,rgba(220,38,38,0.25),transparent_60%)] px-8 py-24 md:px-16"
      >
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:items-center">
          <div>
            <h2
              className={`${anton.className} text-7xl uppercase leading-[0.9] md:text-9xl`}
            >
              Hubungi
              <br />
              Saya<span className="text-red-500">.</span>
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-300">
              Tertarik bekerja sama atau punya lowongan yang cocok? Kirim
              pesan, saya akan membalas secepatnya.
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-red-600 px-6 py-3 font-semibold transition-colors hover:bg-red-500"
            >
              {email} <FaArrowRight />
            </a>
          </div>

          <ul className="space-y-4">
            {contacts.map(({ name, value, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-colors hover:border-red-600"
                >
                  <Icon className="text-3xl text-neutral-200 transition-colors group-hover:text-red-500" />
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-neutral-500">
                      {name}
                    </p>
                    <p className="font-medium">{value}</p>
                  </div>
                  <FaArrowRight className="text-neutral-600 transition-all group-hover:translate-x-1 group-hover:text-red-500" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="border-t border-neutral-900 bg-black px-8 py-6 text-center text-sm text-neutral-500">
        © 2026 Geraldo Hosea Banjarnahor. All rights reserved.
      </footer>
    </>
  );
}