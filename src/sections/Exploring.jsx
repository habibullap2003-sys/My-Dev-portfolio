import { ArrowUpRight, Atom, Braces, BrainCircuit, Database, PanelsTopLeft, ServerCog, Sparkles } from 'lucide-react';
import { currentFocus } from '../data/skills';
import SectionHeading from '../components/SectionHeading';

const icons = [Atom, Braces, ServerCog, Database, BrainCircuit, Sparkles, PanelsTopLeft];
export default function Exploring() {
  return <section className="section shell exploring-section"><div className="section-index">05 <span>RIGHT NOW</span></div><div className="exploring-layout"><SectionHeading eyebrow="CURRENTLY EXPLORING" title={<>The next thing<br/>I’m figuring out<span className="accent-dot">.</span></>}>A live snapshot of the tools and ideas I’m spending time with.</SectionHeading><div className="workspace"><div className="workspace-top"><span><i/> LEARNING_WORKSPACE</span><span>STATUS: ACTIVE</span></div>{currentFocus.map((item, index) => { const Icon = icons[index]; return <div className="focus-row" key={item}><span className="focus-number">0{index + 1}</span><Icon size={18}/><strong>{item}</strong><ArrowUpRight size={14}/></div>; })}<div className="workspace-bottom"><span>THINGS CHANGE. THAT’S THE POINT.</span><span>● IN PROGRESS</span></div></div></div></section>;
}
