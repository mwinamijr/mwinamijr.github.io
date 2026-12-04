import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  Globe,
  Hospital,
  Newspaper,
  School,
  Smartphone,
  Sparkles,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { companyName, companyUrl, description } from "./constants";

type Status = "live" | "soon" | "dev";

interface Project {
  icon: LucideIcon;
  title: string;
  text: string;
  tags: string[];
  status: Status;
  statusText: string;
  link?: { href: string; label: string };
  note?: string;
}

const STATUS_STYLE: Record<Status, string> = {
  live: "bg-green-100 text-green-800",
  soon: "bg-orange/15 text-orange-text",
  dev: "bg-lightblue-soft text-navy",
};

// Live work for our first client, Hayatul Islamiya Complex (Babati, Manyara).
const clientWork: Project[] = [
  {
    icon: Globe,
    title: "Hayatul Islamiya website",
    text: "The schools' public website in Swahili: about, schools, health centre, news, slideshow and downloadable joining forms, all updated by staff from the SIS.",
    tags: ["React 19", "TypeScript", "Vite", "Tailwind", "Firebase"],
    status: "live",
    statusText: "Live",
    link: { href: "https://hayatulislamiya.com", label: "hayatulislamiya.com" },
  },
  {
    icon: School,
    title: "Hayatul SIS (school management)",
    text: "School information management for the primary and secondary schools: students, classes, exams and results, attendance, fees and receipts, payroll, budgets, health and SMS to parents, in English and Kiswahili.",
    tags: ["Django REST", "PostgreSQL", "React", "RTK Query", "shadcn/ui"],
    status: "live",
    statusText: "Live",
    link: { href: "https://sis.hayatulislamiya.com", label: "sis.hayatulislamiya.com" },
  },
  {
    icon: Smartphone,
    title: "Hayatul mobile app",
    text: "Android and iOS app for staff: accountants record payments and print receipts on Bluetooth thermal printers; every employee sees their pay and buys at the school shop on salary.",
    tags: ["React Native", "Expo", "Bluetooth printing"],
    status: "soon",
    statusText: "Coming to Google Play",
    note: "Play Store link coming soon",
  },
];

// Products in development at TechDometz.
const products: Project[] = [
  {
    icon: GraduationCap,
    title: "ShuleOne",
    text: "Multi-tenant school management for many schools on one platform: academic structure, roles and permissions, staff and student attendance with gate and fingerprint devices.",
    tags: ["Next.js 16", "React 19", "FastAPI", "PostgreSQL"],
    status: "dev",
    statusText: "In development",
  },
  {
    icon: Sparkles,
    title: "ElimuHub",
    text: "Interactive learning for Tanzanian students: lessons, learning paths, simulations, games, quizzes and exams, with maths engines that check every answer key.",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "KaTeX"],
    status: "dev",
    statusText: "In development",
  },
  {
    icon: Hospital,
    title: "AfyaOne",
    text: "Hospital and clinic management: patients, appointments, OPD and IPD, laboratory, radiology, pharmacy and stock, insurance, billing and finance, for one or many branches.",
    tags: ["Next.js 15", "FastAPI", "PostgreSQL", "RBAC"],
    status: "dev",
    statusText: "In development",
  },
  {
    icon: Wallet,
    title: "PochiMoja",
    text: "\"One wallet\" for families and offices: shared expenses, budgets and wallets that keep working offline on web and mobile and sync when the connection returns.",
    tags: ["FastAPI", "React PWA", "Expo", "Offline-first"],
    status: "dev",
    statusText: "In development",
  },
  {
    icon: Newspaper,
    title: "Kishamba Media",
    text: "A fast Swahili digital news platform with a newsroom dashboard, editorial workflow, roles for reporters and editors, search and Google News-ready SEO.",
    tags: ["Next.js", "Express", "Prisma", "SEO"],
    status: "dev",
    statusText: "In development",
  },
];

// New TechDometz businesses opening in Mwanza in 2027.
const ventures = [
  { img: "/ventures/repair-hub.png", title: "Repair Hub", accent: "#F58220", text: "Phone and PC repair with a 30-day warranty and fast-moving accessories, run on my own offline-first shop system." },
  { img: "/ventures/electronics.png", title: "Electronics", accent: "#1FA971", text: "Arduino, ESP32 and components, student projects, controllers for farmers and homes, power banks and e-waste buy-back." },
  { img: "/ventures/plastics.png", title: "Plastics", accent: "#FDB515", text: "Recycled plastic turned into branded keyrings, tags and learning toys, plus 3D printing and moulds." },
  { img: "/ventures/studios.png", title: "Studios", accent: "#E5384F", text: "Weddings, graduations and events on video, content for creators and brands, editing and VFX, growing into film." },
];

const ProjectCard: React.FC<{ p: Project }> = ({ p }) => {
  const Icon = p.icon;
  return (
    <div className="group bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-orange transition flex flex-col">
      <span className={`self-start text-xs font-semibold px-2.5 py-1 rounded-full mb-4 ${STATUS_STYLE[p.status]}`}>{p.statusText}</span>
      <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-lg bg-lightblue-soft text-navy group-hover:bg-orange group-hover:text-navy-deep transition">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">{p.title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{p.text}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {p.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-md bg-gray-100 text-gray-600">{t}</span>
        ))}
      </div>
      <div className="mt-auto">
        {p.link ? (
          <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-orange-text hover:underline">
            {p.link.label} <ArrowUpRight className="w-4 h-4" />
          </a>
        ) : p.note ? (
          <span className="text-sm text-gray-500">{p.note}</span>
        ) : null}
      </div>
    </div>
  );
};

const SectionHead: React.FC<{ kicker: string; title: string; text: string }> = ({ kicker, title, text }) => (
  <div className="text-center mb-10">
    <div className="text-xs font-semibold tracking-widest uppercase text-orange-text mb-2">{kicker}</div>
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">{title}</h2>
    <p className="text-gray-600 max-w-3xl mx-auto">{text}</p>
  </div>
);

const Projects: React.FC = () => (
  <>
    <Helmet>
      <title>Projects | Athumani Mwinami</title>
      <meta name="description" content={description} />
    </Helmet>

    {/* Client work */}
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <SectionHead
          kicker="Client work · live"
          title="Hayatul Islamiya Complex"
          text="My first client runs its primary and secondary schools in Babati on systems I designed and built: a public website, a full school information system and a staff mobile app, all on one Django API."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientWork.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </section>

    {/* Products */}
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <SectionHead
          kicker={`${companyName} products · in development`}
          title="Products for more clients"
          text="What I learn running Hayatul's systems goes into products any school, clinic, newsroom or family can use. Each is a complete platform I architect and build end to end."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => <ProjectCard key={p.title} p={p} />)}
          <div className="rounded-xl p-6 border-2 border-dashed border-lightblue-mid flex flex-col justify-center">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Your project next</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Hayatul is my first client, not my last. Pilots of these products and custom builds are open.
            </p>
            <Link to="/contact" className="self-start inline-flex items-center gap-1 px-4 py-2 rounded-lg font-semibold text-navy-deep bg-orange hover:bg-orange-light transition">
              Get in touch <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>

    {/* Ventures */}
    <section className="py-16 px-4 bg-navy">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-10">
          <div className="text-xs font-semibold tracking-widest uppercase text-orange mb-2">Opening in 2027 · Mwanza</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">New {companyName} ventures</h2>
          <p className="text-lightblue-mid max-w-3xl mx-auto">
            Hands-on businesses that grow out of my software, electronics and design work, starting small and close to customers.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ventures.map((v) => (
            <div key={v.title} className="bg-navy-deep rounded-xl p-6 border border-navy-light relative overflow-hidden">
              <img src={v.img} alt="" width={64} height={64} className="w-16 h-16 mb-4" />
              <h3 className="text-lg font-bold text-white">{v.title}</h3>
              <div className="text-xs font-semibold tracking-widest mb-3" style={{ color: v.accent }}>MWANZA · 2027</div>
              <p className="text-sm text-lightblue-mid leading-relaxed">{v.text}</p>
              <div className="absolute left-0 right-0 bottom-0 h-1" style={{ background: v.accent }} />
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href={companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-6 py-3 rounded-lg font-semibold text-navy-deep bg-orange hover:bg-orange-light transition"
          >
            Explore {companyName} <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  </>
);

export default Projects;
