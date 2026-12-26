import codeIcon from "@/assets/code-icon.png";
import codeIconDark from "@/assets/code-icon-dark.png";
import coreldraw from "@/assets/coreldraw.png";
import educationIcon from "@/assets/edu-icon.png";
import educationIconDark from "@/assets/edu-icon-dark.png";
import git from "@/assets/git.png";
import mysql from "@/assets/mysql.png";
import nextjs from "@/assets/nextjs.svg";
import nodejs from "@/assets/nodejs.svg";
import projectIcon from "@/assets/project-icon.png";
import projectIconDark from "@/assets/project-icon-dark.png";
import react from "@/assets/react.png";
import supabase from "@/assets/supabase.svg";
import tailwindcss from "@/assets/tailwindcss.svg";
import vscode from "@/assets/vscode.png";

export const contact = {
  email: "syahputragangga999@gmail.com",
  phone: "085121802003",
  whatsapp: "https://wa.me/6285121802003",
};

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/GanggaaSaputra" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/gangga-aditya-saputra",
  },
  { label: "Instagram", href: "https://www.instagram.com/gnggsptr_/" },
];

export const highlights = [
  {
    icon: codeIcon,
    iconDark: codeIconDark,
    title: "Tech Stack",
    description:
      "HTML, CSS, JavaScript, React.js, Next.js, Node.js, REST API, MySQL, PostgreSQL",
  },
  {
    icon: educationIcon,
    iconDark: educationIconDark,
    title: "Education",
    description:
      "Bachelor of Informatics Engineering, University of Muhammadiyah Gresik",
  },
  {
    icon: projectIcon,
    iconDark: projectIconDark,
    title: "Projects",
    description:
      "Built more than 4 projects across web development, AI, and graphic design",
  },
];

export const tools = [
  { name: "Visual Studio Code", icon: vscode },
  { name: "Git", icon: git },
  { name: "React", icon: react },
  { name: "Next.js", icon: nextjs },
  { name: "Node.js", icon: nodejs },
  { name: "Tailwind CSS", icon: tailwindcss },
  { name: "MySQL", icon: mysql },
  { name: "PostgreSQL (Supabase)", icon: supabase },
  { name: "CorelDRAW", icon: coreldraw },
];
