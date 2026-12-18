import { useState } from 'react';
import { ArrowUpRight, Code2, Mail, Phone, Send } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

export default function Contact() {
  const [opened, setOpened] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`);
    const body = encodeURIComponent(`${form.get('message')}\n\nReply to: ${form.get('email')}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }
  return <section className="section contact-section" id="contact"><div className="shell"><div className="section-index">07 <span>START A CONVERSATION</span></div><div className="contact-layout"><div className="contact-copy"><SectionHeading eyebrow="HAVE AN INTERESTING IDEA?" title={<>Let’s build<br/>something good<span className="accent-dot">.</span></>}>I’m open to frontend development opportunities, collaborations and conversations about technology. Feel free to reach out.</SectionHeading><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={16}/>{profile.email}<ArrowUpRight size={13}/></a><a href="tel:+919705769547"><Phone size={16}/>{profile.phone}<ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span>LinkedIn<ArrowUpRight size={13}/></a><a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={16}/>GitHub<ArrowUpRight size={13}/></a></div></div><form className="contact-form" onSubmit={handleSubmit}><label>Name<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Email<input type="email" name="email" required autoComplete="email" placeholder="you@example.com"/></label><label>Message<textarea name="message" required rows="4" placeholder="What would you like to build?"/></label><button className="button button-primary" type="submit">{opened ? 'Opening your email app' : 'Send a message'} <Send size={15}/></button><small>This opens an email draft addressed to {profile.email}.</small></form></div></div></section>;
}
