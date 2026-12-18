import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Journey from './sections/Journey';
import Exploring from './sections/Exploring';
import GitHub from './sections/GitHub';
import Contact from './sections/Contact';
import './styles/global.css';

export default function App() {
  const [theme, setTheme] = useState('dark');
  return <div className={`app ${theme === 'light' ? 'light-theme' : ''}`}><Navbar theme={theme} onThemeToggle={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}/><main><Hero/><About/><Skills/><Projects/><Journey/><Exploring/><GitHub/><Contact/></main><Footer/></div>;
}
