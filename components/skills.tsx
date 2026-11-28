import { anton } from "@/lib/fonts";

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

const skills = [
  { name: "HTML", Icon: SiHtml5 },
  { name: "PHP", Icon: SiPhp },
  { name: "Laravel", Icon: SiLaravel },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "MySQL", Icon: SiMysql },
  { name: "Python", Icon: SiPython },
  { name: "Git", Icon: SiGit },
  { name: "Photoshop", Icon: DiPhotoshop },
  { name: "Illustrator", Icon: DiIllustrator },
  { name: "Excel", Icon: FaFileExcel },
  { name: "Word", Icon: FaFileWord },
];

export default function Skills() {
  return (
    <div className="pt-6">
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
  );
}