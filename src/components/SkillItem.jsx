import { siCss, siExpress, siGit, siGithub, siHtml5, siJavascript, siLangchain, siMysql, siNodedotjs, siNpm, siReact, siReactrouter, siVite } from 'simple-icons';
import { Atom, Blocks, Braces, BrainCircuit, CodeXml, Columns3, Database, Grid2X2, MonitorSmartphone, PanelsTopLeft, Package, RefreshCw, Sparkles, Webhook, Workflow, Wrench } from 'lucide-react';

const brandIcons = { html5: siHtml5, css: siCss, javascript: siJavascript, react: siReact, reactrouter: siReactrouter, node: siNodedotjs, express: siExpress, mysql: siMysql, langchain: siLangchain, git: siGit, github: siGithub, npm: siNpm, vite: siVite };
const uiIcons = { responsive: MonitorSmartphone, flexbox: Columns3, grid: Grid2X2, component: Blocks, props: Package, state: Workflow, hooks: Atom, dom: PanelsTopLeft, async: RefreshCw, api: Webhook, json: Braces, sql: Database, database: Database, ai: BrainCircuit, openai: Sparkles, tools: Wrench, web: PanelsTopLeft, vscode: CodeXml };

export default function SkillItem({ label, iconName }) {
  const BrandIcon = brandIcons[iconName];
  const UiIcon = uiIcons[iconName] || CodeIcon;
  return <div className="skill-item">{BrandIcon ? <svg className="skill-brand-icon" aria-hidden="true" viewBox="0 0 24 24"><path d={BrandIcon.path}/></svg> : <UiIcon className="skill-ui-icon" aria-hidden="true"/>}<span>{label}</span></div>;
}

function CodeIcon(props) { return <Braces {...props}/>; }
