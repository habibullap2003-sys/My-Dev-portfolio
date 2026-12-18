import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness, CodeXml, FileText } from 'lucide-react';

const artIcons = { resume: FileText, trail: BriefcaseBusiness, blog: CodeXml };

export default function ProjectCard({ project }) {
  const ArtIcon = artIcons[project.visual] || CodeXml;
  const reduceMotion = useReducedMotion();
  return <motion.article className="box3" whileHover={reduceMotion ? undefined : { y: -5 }} transition={{ duration: reduceMotion ? 0 : .2 }}>
    <div className={`project-preview ${project.visual}`} aria-hidden="true"><span className="project-number">PROJECT {project.number}</span><ArtIcon className="project-art-icon" strokeWidth={1.2}/><span className="project-cover-title">{project.name}</span><span className="project-cover-type">{project.type}</span></div>
    <div className="box-3-2"><div className="project-name"><h3>{project.title}</h3><span>{project.name}</span></div><p>{project.description}</p><ul className="project-features">{project.features.slice(0, 3).map(feature => <li key={feature}>{feature}</li>)}</ul><div className="project-tech">{project.stack.map(item => <span key={item}>{item}</span>)}</div>{project.status && <small className="project-status"><i/> {project.status}</small>}<div className="project-buttons">{project.github && <a href={project.github} target="_blank" rel="noreferrer"><CodeXml size={16}/> GitHub <ArrowUpRight size={13}/></a>}{project.live && <a href={project.live} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={13}/></a>}</div></div>
  </motion.article>;
}
