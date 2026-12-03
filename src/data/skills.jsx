import React from 'react';
// Lucide Icons (priority 1)
import { GitBranch } from 'lucide-react';

// React Icons (priority 2 when Lucide doesn't have official brand icon)
import {
  SiFigma,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFastapi,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiGit,
} from 'react-icons/si';

import {
  TbBrandAdobePhotoshop,
  TbBrandAdobeIllustrator,
} from 'react-icons/tb';

import { FaJava } from 'react-icons/fa6';

// Custom SVG fallback (priority 3 when neither Lucide nor React Icons has it)
import { CapcutIcon } from '../components/TechIcons';

/**
 * Skills Folder Data:
 * 1. Design: Figma, Photoshop, Illustrator, CapCut
 * 2. Frontend: React, Tailwind, JavaScript, HTML & CSS
 * 3. Backend: Node.js, Express, Python / FastAPI, Java
 * 4. Databases: MySQL, MongoDB, PostgreSQL, Git Control
 */
export const skillsFoldersData = [
  {
    id: 'design',
    title: 'Designer',
    categoryCode: 'FOLIO.01',
    tags: ['Figma', 'Photoshop', 'Illustrator', 'CapCut'],
    items: [
      {
        id: 'figma',
        name: 'Figma',
        hint: 'UI/UX & Design Systems',
        bgColor: '#1E1E1E',
        icon: <SiFigma size={30} className="text-[#F24E1E]" />,
        miniIcon: <SiFigma size={14} className="text-[#F24E1E]" />,
      },
      {
        id: 'photoshop',
        name: 'Photoshop',
        hint: 'Raster Graphics & Photo Editing',
        bgColor: '#001E36',
        icon: <TbBrandAdobePhotoshop size={32} className="text-[#31A8FF]" />,
        miniIcon: <TbBrandAdobePhotoshop size={14} className="text-[#31A8FF]" />,
      },
      {
        id: 'illustrator',
        name: 'Illustrator',
        hint: 'Vector Art & Brand Assets',
        bgColor: '#330000',
        icon: <TbBrandAdobeIllustrator size={32} className="text-[#FF9A00]" />,
        miniIcon: <TbBrandAdobeIllustrator size={14} className="text-[#FF9A00]" />,
      },
      {
        id: 'capcut',
        name: 'CapCut',
        hint: 'Video Production & Cut Edits',
        bgColor: '#000000',
        icon: <CapcutIcon size={30} className="text-white" />,
        miniIcon: <CapcutIcon size={14} className="text-white" />,
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Front End',
    categoryCode: 'FOLIO.02',
    tags: ['React', 'Tailwind', 'JavaScript', 'HTML & CSS'],
    items: [
      {
        id: 'react',
        name: 'React',
        hint: 'Interactive Component Systems',
        bgColor: '#0A192F',
        icon: <SiReact size={30} className="text-[#00D8FE]" />,
        miniIcon: <SiReact size={14} className="text-[#00D8FE]" />,
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        hint: 'Utility-first Responsive UI',
        bgColor: '#0B1E2D',
        icon: <SiTailwindcss size={30} className="text-[#38BDF8]" />,
        miniIcon: <SiTailwindcss size={14} className="text-[#38BDF8]" />,
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        hint: 'Modern ESNext & Logic',
        bgColor: '#1E1D11',
        icon: <SiJavascript size={28} className="text-[#F7DF1E]" />,
        miniIcon: <SiJavascript size={13} className="text-[#F7DF1E]" />,
      },
      {
        id: 'html-css',
        name: 'HTML & CSS',
        hint: 'Semantic Markup & Modern Styling',
        bgColor: '#1E1210',
        icon: (
          <div className="flex items-center gap-1">
            <SiHtml5 size={26} className="text-[#E34F26]" />
            <SiCss size={26} className="text-[#1572B6]" />
          </div>
        ),
        miniIcon: <SiHtml5 size={14} className="text-[#E34F26]" />,
      },
    ],
  },
  {
    id: 'backend',
    title: 'Back End',
    categoryCode: 'FOLIO.03',
    tags: ['Node.js', 'Express', 'Python / FastAPI', 'Java'],
    items: [
      {
        id: 'node',
        name: 'Node.js',
        hint: 'Server Runtime & Event Loop',
        bgColor: '#0D1C12',
        icon: <SiNodedotjs size={30} className="text-[#539E43]" />,
        miniIcon: <SiNodedotjs size={14} className="text-[#539E43]" />,
      },
      {
        id: 'express',
        name: 'Express',
        hint: 'RESTful API & Middleware',
        bgColor: '#18181B',
        icon: <SiExpress size={30} className="text-white" />,
        miniIcon: <SiExpress size={14} className="text-white" />,
      },
      {
        id: 'python-fastapi',
        name: 'Python FastAPI',
        hint: 'Asynchronous High-Speed APIs',
        bgColor: '#0E1B29',
        icon: (
          <div className="flex items-center gap-1">
            <SiPython size={24} className="text-[#3776AB]" />
            <SiFastapi size={24} className="text-[#05998B]" />
          </div>
        ),
        miniIcon: <SiPython size={14} className="text-[#3776AB]" />,
      },
      {
        id: 'java',
        name: 'Java',
        hint: 'Enterprise OOP & Robust Services',
        bgColor: '#1C1514',
        icon: <FaJava size={30} className="text-[#EA2D2E]" />,
        miniIcon: <FaJava size={14} className="text-[#EA2D2E]" />,
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    categoryCode: 'FOLIO.04',
    tags: ['MySQL', 'MongoDB', 'PostgreSQL', 'Git Control'],
    items: [
      {
        id: 'mysql',
        name: 'MySQL',
        hint: 'Relational Database Management',
        bgColor: '#0D2235',
        icon: <SiMysql size={32} className="text-[#00758F]" />,
        miniIcon: <SiMysql size={14} className="text-[#00758F]" />,
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        hint: 'Document Database & NoSQL',
        bgColor: '#0D1F14',
        icon: <SiMongodb size={30} className="text-[#47A248]" />,
        miniIcon: <SiMongodb size={14} className="text-[#47A248]" />,
      },
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        hint: 'Advanced SQL & Relational Schemas',
        bgColor: '#0F1D2F',
        icon: <SiPostgresql size={30} className="text-[#336791]" />,
        miniIcon: <SiPostgresql size={14} className="text-[#336791]" />,
      },
      {
        id: 'git',
        name: 'Git Control',
        hint: 'Version Control & Branching',
        bgColor: '#221212',
        // Lucide icon prioritized for code/git workflows
        icon: <GitBranch size={30} className="text-[#F05032]" />,
        miniIcon: <SiGit size={14} className="text-[#F05032]" />,
      },
    ],
  },
];
