import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Cloud, CodeXml, Compass, Database, Globe, Layers, Megaphone, PenTool, ShieldCheck, Smartphone, Workflow } from 'lucide-react';

const icons = {
  globe: Globe,
  code: CodeXml,
  smartphone: Smartphone,
  bot: Bot,
  'pen-tool': PenTool,
  megaphone: Megaphone,
  compass: Compass,
  cloud: Cloud,
  database: Database,
  shield: ShieldCheck,
  workflow: Workflow,
  layers: Layers,
};

export const getServiceIcon = (key) => icons[key] || Layers;

export default function ServiceCard({ service }) {
  const Icon = getServiceIcon(service.icon);
  return (
    <Link to={`/services#${service.slug}`} className="card card-hover group relative flex h-full flex-col overflow-hidden p-7">
      <span aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/10 blur-2xl transition duration-500 group-hover:bg-accent/25" />
      <span className="relative grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent transition duration-500 group-hover:bg-royal group-hover:text-white group-hover:rotate-6">
        <Icon size={22} />
      </span>
      <h3 className="relative mt-6 text-xl font-bold">{service.title}</h3>
      <p className="relative mt-3 flex-1 text-sm leading-7 text-muted">{service.summary}</p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Learn more <ArrowUpRight size={15} className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
