import { motion, useReducedMotion } from 'framer-motion';
import { journeySteps } from '../data/skills';
import SectionHeading from '../components/SectionHeading';

export default function Journey() {
  const reduceMotion = useReducedMotion();
  return <section className="section journey-section" id="journey"><div className="shell"><div className="section-index">04 <span>THE PROCESS</span></div><div className="journey-layout"><SectionHeading eyebrow="ALWAYS BUILDING. ALWAYS LEARNING." title={<>The journey<br/>keeps moving<span className="accent-dot">.</span></>}>A learning path shaped by making, experimenting and staying curious.</SectionHeading><div className="journey-list">{journeySteps.map((step, index) => <motion.article className="journey-step" key={step} initial={reduceMotion ? false : { opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : .3, delay: reduceMotion ? 0 : index * .035 }}><span className="journey-number">0{index + 1}</span><i/><strong>{step}</strong><span className="journey-arrow">↗</span></motion.article>)}</div></div></div></section>;
}
