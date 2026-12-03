import React, { useMemo } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Cloud } from 'react-icon-cloud';
import {
  SiReact,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiFigma,
  SiHtml5,
  SiCss,
  SiVite,
  SiDocker,
  SiLinux,
  SiPostman,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { TbBrandAdobePhotoshop, TbBrandAdobeIllustrator } from 'react-icons/tb';

// 22 Curated Tech Stack Icons from Chay SengHap's portfolio
const techStackIcons = [
  { name: 'React', icon: SiReact, color: '#00D8FE' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#539E43' },
  { name: 'Express', icon: SiExpress, color: '#20201F' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'FastAPI', icon: SiFastapi, color: '#05998B' },
  { name: 'Java', icon: FaJava, color: '#EA2D2E' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#336791' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
  { name: 'MySQL', icon: SiMysql, color: '#00758F' },
  { name: 'Git', icon: SiGit, color: '#F05032' },
  { name: 'GitHub', icon: SiGithub, color: '#20201F' },
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Photoshop', icon: TbBrandAdobePhotoshop, color: '#31A8FF' },
  { name: 'Illustrator', icon: TbBrandAdobeIllustrator, color: '#FF9A00' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: SiCss, color: '#1572B6' },
  { name: 'Vite', icon: SiVite, color: '#646CFF' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Linux', icon: SiLinux, color: '#FCC624' },
  { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
];

const cloudOptions = {
  reverse: true,
  depth: 0.95,
  maxSpeed: 0.038,
  minSpeed: 0.012,
  decel: 0.95,
  imageScale: 2.2,
  initial: [0.12, -0.1],
  outlineColour: '#0000',
  tooltip: 'native',
  tooltipDelay: 0,
  wheelZoom: false,
  dragControl: true,
  dragThreshold: 4,
  freezeActive: false,
  clickToFront: 500,
  activeCursor: 'grab',
};

export default function InteractiveIconCloud({ size = 300, staticLayout = false }) {
  // Synchronously generate high-quality SVG data URIs from local react-icons
  // Zero network dependency, zero lag, 100% instant render
  const renderedIcons = useMemo(() => {
    if (staticLayout) return [];

    return techStackIcons.map((item) => {
      const IconComponent = item.icon;
      const svgMarkup = renderToStaticMarkup(
        <IconComponent size={42} color={item.color} />
      );
      const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;

      return (
        <a
          key={item.name}
          href="#"
          onClick={(e) => e.preventDefault()}
          title={item.name}
          style={{ cursor: 'pointer' }}
        >
          <img
            src={dataUri}
            alt={item.name}
            width="42"
            height="42"
            style={{ pointerEvents: 'none' }}
          />
        </a>
      );
    });
  }, [staticLayout]);

  if (staticLayout) {
    return (
      <ul aria-label="Technologies" className="grid w-full max-w-80 grid-cols-5 gap-2 sm:gap-3">
        {techStackIcons.map(({ name, icon: Icon, color }) => (
          <li key={name} title={name} className="flex aspect-square items-center justify-center rounded-lg border border-pencil bg-white">
            <Icon color={color} className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Technology orbit featuring ${techStackIcons.map(({ name }) => name).join(', ')}`}
      className="relative flex w-full items-center justify-center overflow-hidden"
    >
      <Cloud
        key="local-icon-cloud"
        options={cloudOptions}
        containerProps={{
          style: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
          },
        }}
        canvasProps={{
          style: {
            width: '100%',
            maxWidth: `${size}px`,
            aspectRatio: '1/1',
          },
        }}
      >
        {renderedIcons}
      </Cloud>
    </div>
  );
}
