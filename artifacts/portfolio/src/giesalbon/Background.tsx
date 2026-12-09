import type { ReactNode } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Database,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Network,
  Scale,
  Server,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { Leaf } from "./shared";
import { BACKGROUND_CHAPTERS, scrollToSection } from "./nav-items";

/*
 * "Background" page — the earlier portfolio content (Technology, Blockchain,
 * Legal, Education), unchanged in wording, restyled to the Canva design theme.
 */

type Tone = "light" | "dark";

const T = {
  light: {
    section: "bg-white",
    heading: "text-[#102f29]",
    text: "text-[#202c28]",
    muted: "text-[#202c28]/75",
    card: "bg-[#f5f2e9]",
    line: "border-[#102f29]/15",
  },
  dark: {
    section: "bg-[#102f29]",
    heading: "text-[#f5f2e9]",
    text: "text-[#f5f2e9]",
    muted: "text-[#f5f2e9]/75",
    card: "bg-[#1c4339]",
    line: "border-[#f5f2e9]/15",
  },
};

const wrap = "mx-auto w-full max-w-[1366px] px-6 md:px-[5%]";
const eyebrowCls = "text-[13px] font-bold tracking-[0.02em] text-[#c6a66b] md:text-[16.6px]";
const h2Cls = "text-[32px] leading-[1.2] md:text-[clamp(36px,3.65vw,50px)]";
const leadCls = "text-[17px] leading-[1.45] md:text-[clamp(18px,1.65vw,22.5px)]";
const h3Cls = "gb-sans text-[19px] font-bold leading-[1.25] md:text-[22px]";
const labelCls = "text-[12px] font-bold tracking-[0.08em] text-[#c6a66b] md:text-[13px]";

function Chapter({
  id,
  tone,
  index,
  label,
  title,
  lead,
  children,
}: {
  id: string;
  tone: Tone;
  index: string;
  label: string;
  title: ReactNode;
  lead: string;
  children: ReactNode;
}) {
  const t = T[tone];
  return (
    <section id={id} className={`relative scroll-mt-16 overflow-hidden py-16 md:py-24 ${t.section}`}>
      <div className={wrap}>
        <p className={eyebrowCls}>
          {index} / {label}
        </p>
        <h2 className={`mt-3 ${h2Cls} ${t.heading}`}>{title}</h2>
        <p className={`mt-4 max-w-[860px] ${leadCls} ${t.text}`}>{lead}</p>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}

function Card({
  tone,
  className = "",
  children,
}: {
  tone: Tone;
  className?: string;
  children: ReactNode;
}) {
  return <div className={`p-6 md:p-8 ${T[tone].card} ${className}`}>{children}</div>;
}

function Tags({ items, tone }: { items: string[]; tone: Tone }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((tag) => (
        <span
          key={tag}
          className={`border border-[#c6a66b]/60 px-3.5 py-2 text-[12px] font-bold tracking-[0.06em] ${T[tone].text}`}
        >
          {tag.toUpperCase()}
        </span>
      ))}
    </div>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return <span className="text-[#c6a66b] [&_svg]:h-6 [&_svg]:w-6">{children}</span>;
}

/* ------------------------------------------------------------------ */
/* Intro                                                               */
/* ------------------------------------------------------------------ */
const ROLES = [
  "IT Expert & Network Engineer",
  "Blockchain CTO & Innovator",
  "Legal Consultant & Advocate",
  "Co-Founder, SECOTO International",
];

function Intro() {
  return (
    <section className="relative overflow-hidden bg-[#102f29] pb-16 pt-28 md:pb-24 md:pt-36">
      <Leaf
        color="#66d60e"
        className="absolute -left-24 bottom-0 hidden h-[180px] w-[250px] md:block"
      />
      <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16`}>
        <div className="relative">
          <p className={eyebrowCls}>BACKGROUND</p>
          <h1 className="mt-3 text-[44px] leading-[1.1] text-[#f5f2e9] md:text-[clamp(48px,4.8vw,65px)]">
            Gies Abdelmonim
          </h1>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-[15px] font-bold text-[#c6a66b] md:text-[17px]">
            {ROLES.map((r, i) => (
              <li key={r} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true">•</span>}
                {r}
              </li>
            ))}
          </ul>
          <p className={`mt-6 max-w-[600px] ${leadCls} text-[#f5f2e9]`}>
            15+ years spanning technology, blockchain, and law — building at the intersection of
            innovation and impact.
          </p>
          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-[#c6a66b]/50 pt-8">
            {[
              { value: "15+", label: "Years Experience" },
              { value: "3", label: "Domains" },
              { value: "UAE", label: "Based in Dubai" },
            ].map((s) => (
              <div key={s.label}>
                <dd className="m-0 text-[34px] leading-none text-[#c6a66b] [font-family:Gelasio,Georgia,serif]">
                  {s.value}
                </dd>
                <dt className="mt-2 text-[12px] font-bold tracking-[0.08em] text-[#f5f2e9]/80">
                  {s.label.toUpperCase()}
                </dt>
              </div>
            ))}
          </dl>
          <nav aria-label="Chapters" className="mt-10 flex flex-wrap gap-3">
            {BACKGROUND_CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToSection(c.id)}
                className="cursor-pointer bg-[#c6a66b] px-5 py-3 text-[13px] font-bold text-[#102f29] transition hover:brightness-110"
              >
                {c.label.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
        <div className="relative">
          <img
            src="/images/giesalbon/background-portrait.webp"
            alt="Gies Abdelmonim"
            className="aspect-[479/533] w-full object-cover object-top"
          />
          <p className="mt-3 text-[13px] font-bold tracking-[0.06em] text-[#f5f2e9]/80">
            DUBAI, UAE · SINCE 2006
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — Technology                                                     */
/* ------------------------------------------------------------------ */
function Technology() {
  const tone: Tone = "light";
  const t = T[tone];
  return (
    <Chapter
      id="technology"
      tone={tone}
      index="01"
      label="TECHNOLOGY"
      title="Technology & Infrastructure"
      lead="15+ years of engineering robust networks, leading programming teams, and architecting large-scale national infrastructure for the UAE government."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card tone={tone}>
          <Icon><Network /></Icon>
          <h3 className={`mt-4 ${h3Cls} ${t.heading}`}>Core Expertise</h3>
          <ul className={`mt-4 space-y-2.5 text-[16px] md:text-[18px] ${t.text}`}>
            {[
              "Networking, Switching & Routing",
              "Programming Team Leadership",
              "Infrastructure Architecture",
              "System Integration",
            ].map((x) => (
              <li key={x} className="flex gap-3">
                <span className="text-[#c6a66b]">—</span>
                {x}
              </li>
            ))}
          </ul>
        </Card>
        <Card tone={tone}>
          <Icon><Shield /></Icon>
          <h3 className={`mt-4 ${h3Cls} ${t.heading}`}>Certifications & Education</h3>
          <ul className={`mt-4 space-y-3 text-[16px] md:text-[18px] ${t.text}`}>
            {[
              ["BSc", "Bachelor in Network Engineering"],
              ["CS", "Cisco Certified (CCNA, CCNP)"],
              ["MS", "Microsoft Certified (MCSE)"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#102f29] text-[11px] font-bold text-[#c6a66b]">
                  {k}
                </span>
                {v}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-14">
        <h3 className={`flex items-center gap-3 ${h2Cls} !text-[26px] md:!text-[34px] ${t.heading}`}>
          <Icon><Building2 /></Icon>
          Large-scale National Infrastructure
        </h3>
        <p className={`mt-4 max-w-[860px] ${leadCls} ${t.text}`}>
          Consulted on and contributed to critical UAE Government Systems, ensuring high
          availability, security, and scalability.
        </p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {["Labour System", "Immigration System", "Economic System", "Notary System"].map((sys) => (
            <div key={sys} className={`flex flex-col items-start gap-3 p-5 ${t.card}`}>
              <Icon><Server /></Icon>
              <span className={`text-[15px] font-bold md:text-[17px] ${t.heading}`}>{sys}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 bg-[#102f29] p-6 md:p-10">
        <p className={`flex items-center gap-2 ${labelCls}`}>
          <Briefcase className="h-4 w-4" /> FOUNDER & CEO
        </p>
        <h3 className={`mt-3 ${h2Cls} !text-[28px] text-[#f5f2e9] md:!text-[38px]`}>
          Bravostar Infrastructures
        </h3>
        <p className={`mt-4 max-w-[760px] ${leadCls} text-[#f5f2e9]`}>
          Leading a specialized firm that architects and builds robust digital foundations — from
          complex websites and mobile applications to enterprise CRMs and physical networking
          infrastructure.
        </p>
        <div className="mt-6">
          <Tags tone="dark" items={["Web Development", "Mobile Apps", "Enterprise CRMs", "Network Infrastructure"]} />
        </div>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Blockchain                                                     */
/* ------------------------------------------------------------------ */
function Blockchain() {
  const tone: Tone = "dark";
  const t = T[tone];
  const small = `text-[14px] leading-[1.45] md:text-[15px] ${t.muted}`;
  return (
    <Chapter
      id="blockchain"
      tone={tone}
      index="02"
      label="BLOCKCHAIN"
      title="Blockchain & Digital Assets"
      lead="Pioneering gold-backed digital currency and advancing blockchain's role in healthcare infrastructure — operating at the frontier of decentralized technology."
    >
      <Card tone={tone}>
        <p className={labelCls}>CHIEF TECHNOLOGY OFFICER</p>
        <h3 className={`mt-3 ${h2Cls} !text-[28px] md:!text-[38px] ${t.heading}`}>Milli Chain</h3>
        <p className={`mt-4 max-w-[760px] ${leadCls} ${t.text}`}>
          As CTO of Milli Chain, led the end-to-end design and development of two gold-backed
          digital coins — Milli Chain and Milli Coin — pioneering asset-backed cryptocurrency
          infrastructure.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            { title: "Milli Chain", desc: "Gold-backed blockchain network", icon: <Database /> },
            { title: "Milli Coin", desc: "Gold-backed digital currency", icon: <Globe /> },
          ].map((x) => (
            <div key={x.title} className="flex items-start gap-4 bg-[#102f29] p-5">
              <Icon>{x.icon}</Icon>
              <div>
                <p className={`${h3Cls} ${t.heading}`}>{x.title}</p>
                <p className={`mt-1 ${small}`}>{x.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card tone={tone} className="mt-6">
        <p className={`flex items-center gap-2 ${labelCls}`}>
          <Award className="h-4 w-4" /> ACADEMIC CREDENTIAL
        </p>
        <h3 className={`mt-3 ${h2Cls} !text-[26px] md:!text-[34px] ${t.heading}`}>
          Global Master's in Blockchain Technologies
        </h3>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            { label: "Institution", value: "Zigurat Global Institute of Technology" },
            { label: "Location", value: "Barcelona, Spain" },
            { label: "Accreditation", value: "Universidad de Barcelona (IL3-UB)" },
            { label: "Edition", value: "3rd Edition" },
            { label: "Duration", value: "1,500 Hours" },
            { label: "Period", value: "November 2020 – November 2021" },
          ].map((x) => (
            <div key={x.label} className="border-l-2 border-[#c6a66b] pl-4">
              <dt className={labelCls}>{x.label.toUpperCase()}</dt>
              <dd className={`m-0 mt-1 text-[16px] font-bold ${t.text}`}>{x.value}</dd>
            </div>
          ))}
        </dl>
        <p className={`mt-8 text-[16px] leading-[1.5] md:text-[17px] ${t.text}`}>
          Completed an intensive 1,500-hour master's program in blockchain technologies, accredited
          by one of Spain's leading universities — equipping deep expertise in distributed ledger
          systems, smart contracts, DeFi, and enterprise blockchain architecture.
        </p>
      </Card>

      <h3 className={`mt-16 flex items-center gap-3 ${h2Cls} !text-[28px] md:!text-[38px] ${t.heading}`}>
        <Icon><BookOpen /></Icon>
        Blockchain in Healthcare
      </h3>

      <Card tone={tone} className="mt-8">
        <p className={`flex items-center gap-2 ${labelCls}`}>
          <Heart className="h-4 w-4" /> HEALTHCARE INITIATIVE
        </p>
        <h4 className={`mt-3 ${h2Cls} !text-[26px] md:!text-[34px] ${t.heading}`}>Mele Health</h4>
        <p className={`mt-4 max-w-[860px] ${leadCls} ${t.text}`}>
          Contributed to Mele Health, a blockchain-driven initiative redesigning how medical data is
          managed, shared, and secured. Built on Hyperledger Indy Fabric, Mele Health delivers
          bank-level security and convenience to an industry long resistant to digital
          transformation.
        </p>
        <blockquote className="mt-8 border-l-2 border-[#66d60e] bg-[#102f29] p-5 text-[16px] italic leading-[1.5] text-[#f5f2e9]/90 md:text-[17px]">
          "Patients are now demanding the same level of convenience, access, and flexibility they
          are used to as consumers of other products. Similarly, health providers need to free data
          from information silos in order to provide better service to patients."
        </blockquote>
      </Card>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card tone={tone}>
          <p className={labelCls}>PROBLEMS WITH EXISTING HEALTHCARE INFRASTRUCTURE</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { num: "01", title: "Slow", desc: "Locating and sharing data" },
              { num: "02", title: "Expensive", desc: "Data management vendors" },
              { num: "03", title: "Friction", desc: "High levels of bureaucracy" },
              { num: "04", title: "Silo-ed", desc: "Data sits in various unintegrated systems" },
              { num: "05", title: "Inflexible", desc: "Lack of common protocols between data silos" },
              { num: "06", title: "Unreliable", desc: "No universally accepted audit trail" },
            ].map((x) => (
              <div key={x.num} className="bg-[#102f29] p-4">
                <p className="text-[13px] text-[#c6a66b]">{x.num}</p>
                <p className={`mt-1 text-[16px] font-bold ${t.heading}`}>{x.title}</p>
                <p className={`mt-1 ${small}`}>{x.desc}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card tone={tone}>
          <p className={labelCls}>BLOCKCHAIN ADVANTAGES</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            {[
              { title: "Accessible", desc: "Easy to locate and share data without silos", icon: <Globe /> },
              { title: "Decentralized", desc: "Data lives in multiple locations", icon: <Database /> },
              { title: "Economic", desc: "One protocol, highly scalable", icon: <BarChart3 /> },
              { title: "Flexible", desc: "Unlimited levels of access and permissions", icon: <Zap /> },
              { title: "Transparent", desc: "Full provenance — audit record of all data access", icon: <FileText /> },
              { title: "Secure", desc: "Data protected by pre-agreed rules and advanced encryption", icon: <Shield /> },
            ].map((x) => (
              <div key={x.title} className="bg-[#102f29] p-4">
                <span className="text-[#66d60e] [&_svg]:h-4 [&_svg]:w-4">{x.icon}</span>
                <p className={`mt-2 text-[16px] font-bold ${t.heading}`}>{x.title}</p>
                <p className={`mt-1 ${small}`}>{x.desc}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card tone={tone} className="mt-6">
        <p className={labelCls}>USE CASES</p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {[
            { icon: <FileText />, title: "Electronic Medical Records", desc: "Breaking down healthcare data silos — patients control their full record rather than the healthcare institution, with full transparency and privacy." },
            { icon: <Database />, title: "Medical Billing", desc: "Resolving fragmented billing across unintegrated systems through a unified, tamper-proof ledger." },
            { icon: <Globe />, title: "Health Data Exchange", desc: "Common blockchain protocol enabling multi-party collaboration and interoperability between institutions." },
            { icon: <Shield />, title: "Healthcare / Vaccination Passport", desc: "Secure, verifiable digital health credentials that travel with the patient across borders and institutions." },
            { icon: <Users />, title: "Clinical Trials", desc: "Privacy-preserving participation in large studies, with AI training on anonymized data and full audit trails." },
            { icon: <Award />, title: "Credentialing", desc: "Healthcare professionals control their full credential record — instant sharing between jurisdictions." },
          ].map((x) => (
            <div key={x.title} className="flex items-start gap-4 bg-[#102f29] p-5">
              <Icon>{x.icon}</Icon>
              <div>
                <p className={`text-[16px] font-bold ${t.heading}`}>{x.title}</p>
                <p className={`mt-1 ${small}`}>{x.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card tone={tone} className="mt-6">
        <p className={labelCls}>ARCHITECTURE</p>
        <h4 className={`mt-3 ${h3Cls} ${t.heading}`}>Patient Control & Self-Sovereign Identity</h4>
        <p className={`mt-3 text-[16px] leading-[1.5] md:text-[17px] ${t.text}`}>
          Built on the Hyperledger Indy Fabric — purpose-built for decentralized identity. The
          architecture implements SSI (Self-Sovereign Identity) giving patients full control over
          who accesses their data, without relying on any centralized authority.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            { title: "DIDs", desc: "Decentralized Identifiers requiring no centralized resolution authority" },
            { title: "Verifiable Credentials", desc: "Interoperable format for exchange of digital identity between institutions" },
            { title: "Zero Knowledge Proofs", desc: "Validation using small pieces of information without personal identifiers" },
          ].map((x) => (
            <div key={x.title} className="border-l-2 border-[#c6a66b] pl-4">
              <p className={`text-[16px] font-bold ${t.heading}`}>{x.title}</p>
              <p className={`mt-1 ${small}`}>{x.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 bg-[#102f29] p-5">
          <p className={`flex items-center gap-2 ${labelCls}`}>
            <Globe className="h-4 w-4" /> GLOBAL ALIGNMENT — SAUDI VISION 2030
          </p>
          <p className={`mt-3 text-[15px] leading-[1.5] md:text-[16px] ${t.text}`}>
            Mele Health's infrastructure aligns with Saudi Arabia's Vision 2030 Healthcare
            Modernization objectives — including the establishment of a Unified Electronic System
            targeting over 70% of Saudi citizens with unified digital records. The initiative also
            supports improving integration and continuity in service provision across the broader
            GCC region.
          </p>
        </div>
      </Card>

      <Card tone={tone} className="mt-6">
        <p className={labelCls}>PROPOSED PILOT</p>
        <h4 className={`mt-3 ${h3Cls} ${t.heading}`}>SSI Medical Digital Identity</h4>
        <p className={`mt-3 text-[16px] leading-[1.5] md:text-[17px] ${t.text}`}>
          Based on a scheme implemented by the team for Messly in cooperation with the UK NHS —
          placing temporary doctors at NHS hospitals using a decentralized identity and
          trust-triangle framework. Stakeholders (Issuers, Holders, Verifiers) interact through a
          governance framework set by the Public Health Authority.
        </p>
        <div className="mt-6">
          <Tags
            tone={tone}
            items={["Hyperledger Indy", "Self-Sovereign Identity", "UK NHS Framework", "Saudi 2030 Aligned", "Zero Knowledge Proofs", "Verifiable Credentials", "Decentralized IDs", "Trust Triangle"]}
          />
        </div>
      </Card>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Legal                                                          */
/* ------------------------------------------------------------------ */
function Legal() {
  const tone: Tone = "light";
  const t = T[tone];
  return (
    <Chapter
      id="legal"
      tone={tone}
      index="03"
      label="LEGAL"
      title="Legal Consulting & Advocacy"
      lead="A Partner at one of Dubai's prominent law firms — bringing a rare combination of technical depth and legal acuity to complex business and commercial matters."
    >
      <div className="bg-[#102f29] p-6 md:p-10">
        <p className={labelCls}>PARTNER & LEGAL CONSULTANT</p>
        <h3 className={`mt-3 ${h2Cls} !text-[28px] text-[#f5f2e9] md:!text-[38px]`}>
          Saif Al Shamsi Advocate
        </h3>
        <p className="mt-2 text-[13px] font-bold tracking-[0.08em] text-[#f5f2e9]/75">
          DUBAI, UNITED ARAB EMIRATES
        </p>
        <p className={`mt-5 max-w-[760px] ${leadCls} text-[#f5f2e9]`}>
          As Partner and Legal Consultant, providing strategic legal advisory and advocacy services
          with a focus on business formation, corporate law, and commercial dispute resolution
          across the UAE market.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            { icon: <Briefcase />, title: "Corporate Legal Advisory", desc: "Strategic guidance for businesses entering and operating in the UAE market" },
            { icon: <Scale />, title: "Advocacy & Litigation", desc: "Representation in commercial disputes and regulatory matters" },
            { icon: <Globe />, title: "International Business Law", desc: "Cross-border transactions and international trade compliance" },
            { icon: <Building2 />, title: "Business Development", desc: "Legal structuring for company formation and expansion" },
          ].map((x) => (
            <div key={x.title} className="flex items-start gap-4 bg-[#1c4339] p-5">
              <Icon>{x.icon}</Icon>
              <div>
                <p className="text-[17px] font-bold text-[#f5f2e9]">{x.title}</p>
                <p className="mt-1 text-[15px] leading-[1.45] text-[#f5f2e9]/75">{x.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <h3 className={`flex items-center gap-3 ${h2Cls} !text-[26px] md:!text-[34px] ${t.heading}`}>
          <Icon><Users /></Icon>
          From Technology to Law
        </h3>
        <Card tone={tone} className="mt-8">
          <p className={`${leadCls} ${t.text}`}>
            The transition from Chief Technology Officer to Legal Partner is not a pivot — it is an
            evolution. Over a decade of building systems for UAE government ministries, leading
            blockchain projects, and driving business development across industries created an
            unusually deep understanding of how law, technology, and commerce intersect.
          </p>
          <ol className="relative mt-10 ml-2 border-l-2 border-[#c6a66b] pl-8">
            {[
              { year: "2006–2021", role: "IT & Technology Leadership", desc: "15+ years in networking, government systems, and blockchain" },
              { year: "2018–2022", role: "MBA — Business Development", desc: "Deepening expertise in corporate strategy and market expansion" },
              { year: "2022–Present", role: "Master's in Law & Legal Practice", desc: "Formal legal qualification combining with business acumen" },
              { year: "Present", role: "Partner, Saif Al Shamsi Advocate", desc: "Advising businesses at the intersection of technology and law" },
            ].map((x) => (
              <li key={x.role} className="relative mb-8 last:mb-0">
                <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-[#c6a66b] bg-[#f5f2e9]" />
                <p className={labelCls}>{x.year.toUpperCase()}</p>
                <p className={`mt-1 ${h3Cls} ${t.heading}`}>{x.role}</p>
                <p className={`mt-1 text-[15px] md:text-[16px] ${t.muted}`}>{x.desc}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <div className={`mt-6 flex flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-center md:p-8 ${t.card}`}>
        <div className="flex items-center gap-4">
          <Icon><FileText /></Icon>
          <div>
            <p className={`${h3Cls} ${t.heading}`}>Legal Consultation</p>
            <p className={`mt-1 text-[15px] md:text-[16px] ${t.muted}`}>
              Available for corporate and commercial legal advisory
            </p>
          </div>
        </div>
        <a
          href="/#contact"
          className="bg-[#102f29] px-7 py-4 text-[14px] font-bold text-[#f5f2e9] transition hover:brightness-125"
        >
          GET IN TOUCH →
        </a>
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* 04 — Education                                                      */
/* ------------------------------------------------------------------ */
const CREDENTIALS = [
  {
    type: "degree",
    title: "Bachelor's Degree",
    field: "Network Engineering",
    institution: "Faculty of Engineering",
    period: "Late 2000s",
    description: "Foundation in telecommunications, network architecture, and systems engineering — the bedrock of a 15-year technology career.",
  },
  {
    type: "master",
    title: "Global Master's in Blockchain Technologies",
    field: "Blockchain Technology — 3rd Edition",
    institution: "Zigurat Global Institute of Technology, Barcelona, Spain",
    period: "November 2020 – November 2021",
    description: "1,500-hour intensive program accredited by Universidad de Barcelona (IL3-UB). Covering distributed ledgers, smart contracts, DeFi, enterprise blockchain, and decentralized identity.",
  },
  {
    type: "degree",
    title: "Master of Business Administration",
    field: "Business Development",
    institution: "Graduate School of Business",
    period: "2018–2020",
    description: "Focused on strategic business development, financial analysis, and market expansion — translating technical expertise into boardroom-level leadership.",
  },
  {
    type: "degree",
    title: "Master's in Law",
    field: "Law & Legal Practice",
    institution: "Faculty of Law",
    period: "2022–Present",
    description: "Advanced legal qualification enabling practice as an advocate and legal consultant, with focus on commercial, corporate, and technology law.",
  },
  {
    type: "cert",
    title: "Cisco Professional Certifications",
    field: "CCNA & CCNP",
    institution: "Cisco Systems",
    period: "Professional Certification",
    description: "Industry-standard networking certifications validating expertise in network design, implementation, security, and troubleshooting.",
  },
  {
    type: "cert",
    title: "Microsoft Certified Systems Engineer",
    field: "MCSE",
    institution: "Microsoft Corporation",
    period: "Professional Certification",
    description: "Advanced Microsoft certification covering enterprise-level Windows Server, Active Directory, and systems integration.",
  },
];

const TYPE_LABEL: Record<string, string> = {
  degree: "DEGREE",
  master: "MASTER'S",
  cert: "CERTIFICATION",
};

function Education() {
  const tone: Tone = "dark";
  const t = T[tone];
  return (
    <Chapter
      id="education"
      tone={tone}
      index="04"
      label="EDUCATION"
      title="Education & Credentials"
      lead="A lifelong commitment to mastery — spanning engineering, blockchain, business, and law across three continents."
    >
      <dl className="grid grid-cols-1 gap-6 bg-[#1c4339] p-6 sm:grid-cols-3 md:p-8">
        {[
          { label: "Degrees Earned", value: "4" },
          { label: "Professional Certifications", value: "3+" },
          { label: "Countries Studied", value: "UAE · Spain · Online" },
        ].map((s) => (
          <div key={s.label}>
            <dd className="m-0 text-[30px] leading-tight text-[#c6a66b] [font-family:Gelasio,Georgia,serif] md:text-[36px]">
              {s.value}
            </dd>
            <dt className={`mt-2 text-[12px] font-bold tracking-[0.08em] ${t.muted}`}>
              {s.label.toUpperCase()}
            </dt>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {CREDENTIALS.map((c) => (
          <article
            key={c.title}
            className={`flex flex-col p-6 md:p-8 ${c.type === "master" ? "bg-[#f5f2e9]" : "bg-[#1c4339]"}`}
          >
            {(() => {
              const light = c.type === "master";
              const head = light ? "text-[#102f29]" : "text-[#f5f2e9]";
              const body = light ? "text-[#202c28]" : "text-[#f5f2e9]/80";
              return (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-2 bg-[#c6a66b] px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-[#102f29]">
                      {c.type === "cert" ? <Award className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
                      {TYPE_LABEL[c.type]}
                    </span>
                    <span className={`text-right text-[13px] font-bold ${body}`}>{c.period}</span>
                  </div>
                  <h3 className={`mt-5 text-[22px] leading-[1.25] md:text-[26px] ${head}`}>{c.title}</h3>
                  <p className={`mt-1 text-[16px] font-bold ${light ? "text-[#102f29]" : "text-[#66d60e]"}`}>
                    {c.field}
                  </p>
                  <p className={`mt-3 flex items-center gap-2 text-[12px] font-bold tracking-[0.06em] ${body}`}>
                    <BookOpen className="h-3.5 w-3.5" /> {c.institution.toUpperCase()}
                  </p>
                  <p className={`mt-4 text-[15px] leading-[1.5] md:text-[16px] ${body}`}>{c.description}</p>
                </>
              );
            })()}
          </article>
        ))}
      </div>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ */
/* Closing                                                             */
/* ------------------------------------------------------------------ */
function Closing() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <Leaf color="#00bf63" className="absolute -right-16 -top-16 h-[160px] w-[160px] md:h-[230px] md:w-[230px]" />
      <div className={wrap}>
        <h2 className="text-[40px] leading-[1.2] text-[#102f29] md:text-[clamp(48px,5.2vw,71px)]">
          Let’s connect.
        </h2>
        <p className={`mt-4 max-w-[640px] ${leadCls} text-[#202c28]`}>
          For institutional enquiries, partnerships and media opportunities.
        </p>
        <a
          href="/#contact"
          className="mt-8 inline-flex items-center bg-[#c6a66b] px-6 py-4 text-[15px] font-bold text-[#102f29] transition hover:brightness-110"
        >
          SEND AN ENQUIRY →
        </a>
      </div>
      <div className={`${wrap} mt-16`}>
        <div className="flex items-center justify-between border-t border-[#c6a66b] pt-5 text-[11px] text-[#102f29] md:text-[12px]">
          <span className="whitespace-pre">{"GIES ABDELMONIM AHMED MOHAMED   /   PERSONAL WEBSITE"}</span>
          <a href="/" className="font-bold text-[#c6a66b] hover:underline">
            HOME
          </a>
        </div>
      </div>
    </section>
  );
}

export function BackgroundPage() {
  return (
    <>
      <Intro />
      <Technology />
      <Blockchain />
      <Legal />
      <Education />
      <Closing />
    </>
  );
}
