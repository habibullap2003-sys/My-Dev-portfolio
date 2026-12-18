import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { education, profile, profilePhoto } from '../data/profile';

export default function About() {
  const reduceMotion = useReducedMotion();

  return <section className="section shell about-section" id="about">
    <div className="section-index">01 <span>GET TO KNOW ME</span></div>
    <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>More than just<br/>writing code<span className="accent-dot">.</span></>}/>
    <div className="about-grid">
      <motion.div className="about-photo-wrap" initial={reduceMotion ? false : { opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : .45 }}>
        {profilePhoto ? <img className="about-photo" src={profilePhoto} alt={`Portrait of ${profile.name}`} width="864" height="1089" loading="lazy"/> : <div className="about-photo-placeholder">Portrait<br/><small>profile-photo.webp</small></div>}
        <span className="photo-caption">{profile.name} <i/> {profile.location}</span>
      </motion.div>
      <div className="about-content">
        <div className="about-bio">
          <p>I'm Patan Habeebulla, a Frontend Developer passionate about building modern, responsive and user-friendly web applications.</p>
          <p>I enjoy transforming ideas into functional digital experiences using React.js, JavaScript, HTML and CSS. My development journey has helped me build practical projects involving reusable components, REST API integration, application workflows and responsive interfaces.</p>
          <p>Alongside frontend development, I'm expanding my knowledge of backend technologies, databases and Generative AI. I enjoy exploring new technologies, solving problems and continuously improving my development skills.</p>
          <p>My goal is to build meaningful digital products that combine thoughtful design, reliable functionality and modern technology.</p>
        </div>
        <div className="education-timeline">
          <h3><GraduationCap size={18}/> Education</h3>
          {education.map(item => <article key={item.qualification}><i/><div><span>{item.period}</span><strong>{item.qualification}</strong><small>{item.institution}</small></div></article>)}
        </div>
      </div>
    </div>
    <div className="about-principles">
      <article><span>01 / APPROACH</span><strong>Build for people</strong><p>Clear interfaces, thoughtful details and reliable behavior.</p></article>
      <article><span>02 / INTERESTS</span><strong>Frontend × AI</strong><p>Exploring how modern interfaces can make AI useful.</p></article>
      <article><span>03 / LEARNING</span><strong>Keep expanding</strong><p>Growing toward full-stack development through projects.</p></article>
    </div>
  </section>;
}
