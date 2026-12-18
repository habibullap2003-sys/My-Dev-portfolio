import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';

const links = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact']];

export default function Navbar({ theme, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');
  useEffect(() => {
    const sections = links.map(([, href]) => document.querySelector(href)).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(`#${current.target.id}`);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .2, .5, .8] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <header className="site-header"><nav className="nav shell" aria-label="Main navigation">
    <a className="brand" href="#home">{profile.brand}<span>•</span></a>
    <button className="menu-toggle icon-button" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
    <div className={`nav-links ${open ? 'is-open' : ''}`}>{links.map(([label, href]) => <a className={active === href ? 'active' : ''} aria-current={active === href ? 'location' : undefined} key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}</div>
    <div className="nav-actions"><a className="availability" href="#contact"><i/> Available for opportunities</a><a className="resume-link" href={profile.resume} download="Patan-Habeebulla-Resume.pdf"><Download size={15}/> Resume</a><button className="icon-button theme-toggle" onClick={onThemeToggle} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>{theme === 'dark' ? <Sun/> : <Moon/>}</button></div>
  </nav></header>;
}
