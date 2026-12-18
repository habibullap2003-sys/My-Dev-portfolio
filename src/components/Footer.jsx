import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';
const currentYear = new Date().getFullYear();
const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']];
export default function Footer() {
  return <footer className="footer shell"><a className="brand" href="#home">{profile.brand}<span>•</span></a><nav className="footer-nav" aria-label="Footer navigation">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav><div className="footer-socials"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><a href={`mailto:${profile.email}`}>Email <ArrowUpRight size={13}/></a></div><small>© {currentYear} {profile.name}. All Rights Reserved.</small><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={16}/></a></footer>;
}
