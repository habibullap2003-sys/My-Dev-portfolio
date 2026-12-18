import { motion, useReducedMotion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import SkillItem from '../components/SkillItem';
import { skillGroups, strengths } from '../data/skills';

export default function Skills() {
  const reduceMotion = useReducedMotion();
  return <section className="section shell skills-section" id="skills"><div className="section-index">02 <span>TOOLS OF THE TRADE</span></div><SectionHeading eyebrow="A GROWING TOOLKIT" title={<>My technology<br/>playground<span className="accent-dot">.</span></>}>Skills I use while building projects and continue to develop through practice.</SectionHeading><div className="skill-groups">{skillGroups.map((group, index) => <motion.article className="skill-group" key={group.title} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: reduceMotion ? 0 : .35, delay: reduceMotion ? 0 : index % 2 * .06 }}><h3>{group.title}</h3><div className="skills">{group.items.map(([label, iconName]) => <SkillItem key={label} label={label} iconName={iconName}/>)}</div></motion.article>)}</div><div className="strengths"><span>ALSO BRINGING</span>{strengths.map(strength => <small key={strength}>{strength}</small>)}</div></section>;
}
