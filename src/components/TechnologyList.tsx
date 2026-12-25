import * as React from 'react';
import { FC } from 'react';

const TECH_LABELS: Record<string, string> = {
  github: 'GitHub',
  kotlin: 'Kotlin',
  go: 'Go',
  terraform: 'Terraform',
  docker: 'Docker',
  kubernetes: 'Kubernetes',
  postgresql: 'PostgreSQL',
  spring: 'Spring',
  nodejs: 'Node.js',
  nomad: 'Nomad',
  typescript: 'TypeScript',
  react: 'React',
  mongodb: 'MongoDB',
  gitlab: 'GitLab',
  java: 'Java',
  javascript: 'JavaScript',
  subversion: 'Subversion',
  angularjs: 'AngularJS',
  sass: 'Sass',
  html5: 'HTML5',
  materialui: 'Material UI',
  gatsby: 'Gatsby',
  tailwindcss: 'Tailwind CSS',
  devicon: 'Devicon',
  android: 'Android',
  css3: 'CSS3',
};

const formatLabel = (tech: string) =>
  TECH_LABELS[tech] || tech.charAt(0).toUpperCase() + tech.slice(1);

export const TehcnologyList: FC<{
  technologies: string[];
  colored?: boolean;
}> = ({ technologies, colored }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {technologies.map((technology) => (
        <span
          key={technology}
          title={formatLabel(technology)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.05] border border-[#8fd9b8]/20 text-xs font-medium text-[#cdeee0]"
        >
          <i
            className={`text-sm devicon-${technology}-plain ${colored ? 'colored' : 'text-[#8fd9b8]'}`}
            aria-hidden="true"
          />
          <span>{formatLabel(technology)}</span>
        </span>
      ))}
    </div>
  );
};

export const TechnologyList = TehcnologyList;
