import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return <section className="section shell projects-section" id="projects"><div className="section-index">03 <span>SELECTED WORK</span></div><SectionHeading eyebrow="BROWSE MY RECENT" title={<>Things I’ve<br/>been building<span className="accent-dot">.</span></>}/><div className="sec-4-2">{projects.map(project => <ProjectCard key={project.number} project={project}/>)}</div></section>;
}
