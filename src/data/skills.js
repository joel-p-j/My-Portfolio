import { 
  FaReact, FaPython, FaHtml5, FaCss3Alt, FaJs, 
  FaGitAlt, FaGithub, FaFigma 
} from 'react-icons/fa';
import { SiTailwindcss, SiDjango, SiPostgresql, SiMysql, SiPostman } from 'react-icons/si';

/**
 * Skills Data
 * 
 * To add a new skill:
 * 1. Import the icon from 'react-icons' (find icons at https://react-icons.github.io/react-icons/)
 * 2. Add a new object to the array below
 * 
 * Format:
 * { 
 *   name: "Skill Name",
 *   icon: IconComponent,
 *   color: "#HexColor" (brand color for the skill)
 * }
 */

export const skills = [
  { name: "React JS", icon: FaReact, color: "#61DAFB" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E" },
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "Django", icon: SiDjango, color: "#092E20" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#38B2AC" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Git", icon: FaGitAlt, color: "#F05032" },
  { name: "Figma", icon: FaFigma, color: "#F24E1E" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
];
