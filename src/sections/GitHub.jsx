import { ArrowUpRight, Code2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

export default function GitHub() {
  const repositories = projects.filter(project => project.github);
  return <section className="github-section"><div className="shell github-layout"><div><div className="section-index">06 <span>OPEN SOURCE & EXPERIMENTS</span></div><SectionHeading eyebrow="MY WORK, IN THE OPEN" title={<>Code is where<br/>ideas become real<span className="accent-dot">.</span></>}/><p className="github-interest">I’m interested in learning in the open, exploring useful tools and growing through collaboration.</p><a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Visit my GitHub profile <ArrowUpRight size={15}/></a></div><div className="github-panel"><div className="github-panel-top"><Code2 size={24}/><span className="eyebrow">GITHUB PROFILE</span></div><strong>habibullap2003-sys</strong><p>Selected project repositories</p><div className="github-repositories">{repositories.map(project => <a key={project.number} href={project.github} target="_blank" rel="noreferrer"><span><small>{project.number} / REPOSITORY</small><strong>{project.name}</strong></span><ArrowUpRight size={15}/></a>)}</div><a className="github-cta" href={profile.github} target="_blank" rel="noreferrer">Explore repositories <ArrowUpRight size={15}/></a></div></div></section>;
}
