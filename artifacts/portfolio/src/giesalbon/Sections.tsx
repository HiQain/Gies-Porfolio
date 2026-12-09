import { Fragment, type ReactNode } from "react";
import { IMG, Eyebrow, Leaf, PageFooter, at, sectionH } from "./shared";
import { BACKGROUND_PATH, NAV_MAIN, scrollToSection } from "./nav-items";

/* ------------------------------------------------------------------ */
/* 00 — Hero                                                           */
/* ------------------------------------------------------------------ */
export function Hero() {
  return (
    <section
      id="home"
      className="gb-s bg-[#102f29] max-md:flex max-md:flex-col max-md:px-6 max-md:pb-12 max-md:pt-24"
    >
      <img src={`${IMG}/bg-hero.webp`} alt="" className="gb-cover" fetchPriority="high" />
      <div className="gb-mobile-only absolute inset-0 bg-gradient-to-b from-[#102f29]/55 via-[#102f29]/20 to-[#102f29]/70" />

      {/* Design header (desktop) */}
      <p
        className="gb-a gb-f gb-desktop-only font-bold text-[#c6a66b]"
        style={at(56, 27, { w: 171, fs: 26.1 })}
      >
        GIESALBON.
      </p>
      <nav
        aria-label="Primary"
        className="gb-a gb-f gb-gap gb-desktop-only flex text-[#f5f2e9]"
        style={at(427, 36, { fs: 16.6, gap: 24.6 })}
      >
        {NAV_MAIN.map((item) => (
          <Fragment key={item.id}>
            {item.id === "contact" && (
              <a
                href={BACKGROUND_PATH}
                className="leading-[1.2] transition-colors hover:text-[#c6a66b]"
              >
                BACKGROUND
              </a>
            )}
            <button
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="cursor-pointer leading-[1.2] transition-colors hover:text-[#c6a66b]"
            >
              {item.label.toUpperCase()}
            </button>
          </Fragment>
        ))}
      </nav>
      <div
        className="gb-a gb-desktop-only bg-[#c6a66b]"
        style={at(56, 84, { w: 1254, h: 2 })}
      />

      <div className="max-md:relative max-md:z-10">
        <h1
          className="gb-a gb-f text-[#f5f2e9] max-md:text-[40px]"
          style={at(69, 192, { w: 683, fs: 65.2 })}
        >
          Leadership beyond
          <br />
          boundaries.
        </h1>
        <p
          className="gb-a gb-f text-[#f5f2e9] max-md:mt-4 max-md:text-[20px]"
          style={at(69, 351, { w: 623, fs: 29.6 })}
        >
          A vision for people, sport and planet.
        </p>
        <p
          className="gb-a gb-f uppercase text-[#f5f2e9] max-md:mt-10 max-md:text-[14px]"
          style={at(77, 450, { w: 457, fs: 21.7 })}
        >
          Philanthropist &amp; Green Investor
        </p>
        <p
          className="gb-a gb-f font-bold text-[#f5f2e9] max-md:mt-1 max-md:text-[21px]"
          style={at(69, 476, { w: 623, fs: 29.6 })}
        >
          Gies Abdelmonim Ahmed Mohamed
        </p>
        <p
          className="gb-a gb-f whitespace-pre font-bold text-[#c6a66b] max-md:mt-1 max-md:text-[14px]"
          style={at(69, 511, { w: 683, fs: 19 })}
        >
          {"CO-FOUNDER  /  SECOTO"}
        </p>
        <button
          type="button"
          onClick={() => scrollToSection("vision")}
          className="gb-a gb-f gb-pl gb-btn cursor-pointer bg-[#c6a66b] text-[#102f29] max-md:mt-7 max-md:h-12 max-md:px-5 max-md:text-[14px]"
          style={at(69, 559, { w: 299, h: 55, fs: 17.8, pl: 17 })}
        >
          EXPLORE MY VISION
        </button>
      </div>

      <img
        src={`${IMG}/hero-portrait.webp`}
        alt="Gies Abdelmonim Ahmed Mohamed"
        className="gb-a gb-img relative max-md:mt-10 max-md:aspect-[479/533] max-md:w-full"
        style={at(810, 158, { w: 479, h: 533 })}
      />

      <PageFooter footer page="01" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 01 — About                                                          */
/* ------------------------------------------------------------------ */
export function About() {
  return (
    <section
      id="about"
      className="gb-s bg-white max-md:px-6 max-md:pb-0 max-md:pt-16"
      style={sectionH(845)}
    >
      <Leaf
        color="#00bf63"
        className="gb-a max-md:absolute max-md:-right-10 max-md:-top-10 max-md:h-28 max-md:w-28"
        style={at(1174, -115, { w: 230, h: 230 })}
      />
      <Eyebrow x={69} y={115}>
        01 / ABOUT
      </Eyebrow>
      <h2
        className="gb-a gb-f text-[#102f29] max-md:mt-3 max-md:text-[32px]"
        style={at(69, 158, { w: 1195, fs: 49.8 })}
      >
        The person behind the vision
      </h2>
      <p
        className="gb-a gb-f text-[#202c28] max-md:mt-3 max-md:text-[17px]"
        style={at(69, 256, { w: 1195, fs: 22.5 })}
      >
        A personal journey of leadership and commitment.
      </p>
      <p
        className="gb-a gb-f font-bold text-[#102f29] max-md:mt-10 max-md:text-[23px]"
        style={at(546, 384, { w: 717, fs: 33.2 })}
      >
        Gies Abdelmonim Ahmed Mohamed
      </p>
      <div
        className="gb-a gb-f gb-lead1 gb-paras text-[#202c28] max-md:mt-4 max-md:text-[16px] max-md:leading-[1.5]"
        style={at(569, 478, { w: 571, fs: 22.5 })}
      >
        <p>Entrepreneur • Philanthropist • Green Investor</p>
        <p>
          Gies Abdelmonim Ahmed Mohamed is an entrepreneur, philanthropist and green investor
          committed to creating lasting value for humanity and the environment.
        </p>
        <p>
          With business investments in the legal services sector in the United Arab Emirates, he
          embraces responsible entrepreneurship, institutional integrity and sustainable economic
          development.
        </p>
      </div>
      <img
        src={`${IMG}/about-photo.webp`}
        alt="Gies Abdelmonim Ahmed Mohamed"
        loading="lazy"
        className="gb-a gb-img max-md:-mx-6 max-md:mt-10 max-md:aspect-[476/464] max-md:w-[calc(100%+3rem)] max-md:max-w-none"
        style={at(0, 384, { w: 476, h: 464 })}
      />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About, continued — river                                            */
/* ------------------------------------------------------------------ */
export function AboutRiver() {
  return (
    <section
      id="about-secoto"
      className="gb-s bg-[#102f29] max-md:flex max-md:flex-col max-md:px-6 max-md:pt-14"
    >
      {/* Background includes the seated portrait, as composed in the design.
          On mobile it becomes an image block below the text. */}
      <img
        src={`${IMG}/bg-river.webp`}
        alt="Gies Abdelmonim seated, holding a Green Cup publication, in front of a river through the rainforest"
        loading="lazy"
        className="gb-a gb-img max-md:order-last max-md:-mx-6 max-md:mt-10 max-md:aspect-[4/3] max-md:w-[calc(100%+3rem)] max-md:max-w-none max-md:object-[92%_100%]"
        style={at(0, 0, { w: 1366, h: 768 })}
      />
      <Leaf
        color="#66d60e"
        className="gb-a gb-desktop-only"
        style={at(-168, 529, { w: 337, h: 239 })}
      />
      <div
        className="gb-a gb-f gb-lead2 gb-paras relative text-white max-md:text-[17px] max-md:leading-[1.5]"
        style={at(132, 76, { w: 706, fs: 25.2 })}
      >
        <p>
          As Co-Founder of SECOTO, Gies combines his strategic vision, intellectual and financial
          contributions to advance environmental conservation through sports, culture,
          entertainment and innovation.
        </p>
        <p>
          His philanthropic vision focuses on youth empowerment, community development and creating
          opportunities for future generations. He believes that investment should go beyond
          financial returns to become a powerful instrument for social transformation and
          environmental protection.
        </p>
        <p>Investing with purpose. Empowering humanity. Preserving our planet.</p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 02 — Vision                                                         */
/* ------------------------------------------------------------------ */
const VISION = [
  {
    n: "01", label: "PEOPLE", caption: "Empower communities and young people.",
    img: "vision-people", alt: "Young people playing football",
    nx: 77, lx: 150, ix: 69, cx: 96,
  },
  {
    n: "02", label: "PLANET", caption: "Champion conservation and climate action.",
    img: "vision-planet", alt: "Forest landscape",
    nx: 491, lx: 572, ix: 491, cx: 491,
  },
  {
    n: "03", label: "PARTNERSHIP", caption: "Encourage international collaboration.",
    img: "vision-partnership", alt: "Partners shaking hands",
    nx: 913, lx: 994, ix: 913, cx: 922,
  },
];

export function Vision() {
  return (
    <section id="vision" className="gb-s bg-[#102f29] max-md:px-6 max-md:py-16">
      <Eyebrow x={77} y={94}>
        02 / VISION
      </Eyebrow>
      <h2
        className="gb-a gb-f text-[#f5f2e9] max-md:mt-3 max-md:text-[32px]"
        style={at(69, 124, { w: 1195, fs: 49.8 })}
      >
        A legacy beyond generations
      </h2>
      <p
        className="gb-a gb-f text-[#f5f2e9] max-md:mt-3 max-md:text-[17px]"
        style={at(56, 200, { w: 1195, fs: 22.5 })}
      >
        Connecting human passion with environmental responsibility.
      </p>
      <div className="max-md:mt-10 max-md:space-y-10">
        {VISION.map((v) => (
          <div key={v.n}>
            <div className="max-md:flex max-md:items-baseline max-md:gap-4">
              <p
                className="gb-a gb-f text-[#c6a66b] max-md:text-[22px]"
                style={at(v.nx, 290, { fs: 30.8 })}
              >
                {v.n}
              </p>
              <p
                className="gb-a gb-f font-bold text-[#f5f2e9] max-md:text-[20px]"
                style={at(v.lx, 290, { fs: 28.4 })}
              >
                {v.label}
              </p>
            </div>
            <img
              src={`${IMG}/${v.img}.webp`}
              alt={v.alt}
              loading="lazy"
              className="gb-a gb-img max-md:mt-3 max-md:aspect-[397/307] max-md:w-full"
              style={at(v.ix, 341, { w: 397, h: 307 })}
            />
            <p
              className="gb-a gb-f text-[#f5f2e9] max-md:mt-3 max-md:text-[17px]"
              style={at(v.cx, 666, { w: 341, fs: 23.7 })}
            >
              {v.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 03 — Global initiatives (logos)                                     */
/* ------------------------------------------------------------------ */
const LOGOS = [
  { file: "logo-gccc", alt: "GCCC — Green Cup of Climate Change" },
  { file: "logo-eco-sports-clubs", alt: "Eco Sports Clubs" },
  { file: "logo-one-tree-per-fan", alt: "One Tree Per Fan" },
  { file: "logo-secoto-magazine", alt: "SECOTO Magazine" },
  { file: "logo-secoto-eco-fashion", alt: "SECOTO Eco Sports Fashion" },
  { file: "logo-secoto-museums", alt: "SECOTO Sports for Nature Museums" },
];

export function Initiatives() {
  return (
    <section id="initiatives" className="gb-s bg-[#051703] max-md:px-6 max-md:py-16">
      {/* Desktop: the composed design background (logos + faded portrait) */}
      <img
        src={`${IMG}/bg-initiatives.webp`}
        alt=""
        loading="lazy"
        className="gb-cover gb-desktop-only"
      />
      <ul className="sr-only">
        {LOGOS.map((l) => (
          <li key={l.file}>{l.alt}</li>
        ))}
      </ul>
      <Eyebrow x={69} y={115}>
        03 / GLOBAL INITIATIVES
      </Eyebrow>
      <h2
        className="gb-a gb-f text-white max-md:mt-3 max-md:text-[32px]"
        style={at(69, 158, { w: 1195, fs: 49.8 })}
      >
        The SECOTO portfolio
      </h2>
      <p
        className="gb-a gb-f text-white max-md:mt-3 max-md:text-[17px]"
        style={at(69, 256, { w: 1195, fs: 22.5 })}
      >
        Explore the initiatives connected to our shared founding vision.
      </p>
      <div className="gb-mobile-only mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-10" aria-hidden="true">
        {LOGOS.map((l) => (
          <img
            key={l.file}
            src={`${IMG}/${l.file}.png`}
            alt=""
            loading="lazy"
            className="mx-auto max-h-16 w-auto max-w-full object-contain"
          />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Initiative slides                                                   */
/* ------------------------------------------------------------------ */
type Slide = {
  id: string;
  bg: string;
  bgBox: [number, number, number, number];
  overlay?: { box: [number, number, number, number]; opacity: number };
  eyebrow?: string;
  title: string;
  titleColor?: string;
  subtitle: string;
  subtitleColor?: string;
  body: ReactNode;
  bodyY: number;
  buttonColor?: string;
  portrait: string;
  portraitBox: [number, number, number];
  footer?: boolean;
  page?: string;
};

const B = ({ children }: { children: ReactNode }) => <strong className="font-bold">{children}</strong>;

const SLIDES: Slide[] = [
  {
    id: "green-cups",
    bg: "bg-green-cups",
    bgBox: [0, 0, 1366, 768],
    eyebrow: "GLOBAL INITIATIVES / 01",
    title: "Green Cups",
    subtitle: "Sport and climate action",
    subtitleColor: "#66d60e",
    body: (
      <>
        Through intellectual and financial contributions to the establishment of the Green Cups,{" "}
        <B>Giesalbon</B> seeks to bring young people into the global climate agenda by nurturing
        their sporting talents and transforming their passion into environmental responsibility.
      </>
    ),
    bodyY: 384,
    buttonColor: "#66d60e",
    portrait: "green-cups-portrait",
    portraitBox: [748, 133, 536],
    page: "06",
  },
  {
    id: "one-tree-per-fan",
    bg: "bg-one-tree",
    bgBox: [0, 0, 1365, 768],
    overlay: { box: [56, 119, 653, 572], opacity: 0.28 },
    title: "One Tree Per Fan",
    subtitle: "Conservation and fan engagement",
    body: (
      <>
        <B>Giesalbon</B> champions green investment as a means of transforming the extraordinary
        influence of sports fans into tangible conservation actions, connecting the excitement of
        sporting events with the restoration of our planet.
      </>
    ),
    bodyY: 410,
    portrait: "one-tree-portrait",
    portraitBox: [748, 133, 536],
    footer: true,
    page: "07",
  },
  {
    id: "eco-sports-clubs",
    bg: "bg-eco-sports",
    bgBox: [0, 0, 1365, 768],
    title: "Eco Sports Clubs",
    subtitle: "Youth and community empowerment",
    subtitleColor: "#66d60e",
    body: (
      <>
        Recognizing that lasting change begins within communities, <B>Giesalbon</B> supports a
        vision where young people can access sporting opportunities while developing environmental
        awareness, leadership skills and a culture of sustainability.
      </>
    ),
    bodyY: 410,
    portrait: "eco-sports-portrait",
    portraitBox: [743, 102, 563],
    footer: true,
  },
  {
    id: "sports-for-nature-museum",
    bg: "bg-museum",
    bgBox: [0, 0, 1365, 768],
    overlay: { box: [48, 119, 652, 536], opacity: 0.64 },
    title: "Sports for Nature Museum",
    subtitle: "Education and natural heritage",
    body: (
      <>
        Giesalbon master mind behind envisions an international institution Road 2030 where the
        relationship between sports, culture and nature is preserved, celebrated and passed on to
        future generations as part of humanity&apos;s shared heritage.
      </>
    ),
    bodyY: 410,
    portrait: "museum-portrait",
    portraitBox: [734, 119, 563],
    page: "11",
  },
  {
    id: "solar-for-communities",
    bg: "bg-solar",
    bgBox: [0, 0, 1365, 768],
    overlay: { box: [33, 147, 668, 536], opacity: 0.5 },
    title: "Solar for Communities",
    titleColor: "#66d60e",
    subtitle: "Renewable energy access",
    body: (
      <>
        Gies recognizes renewable energy as a foundation for social and economic progress,
        advocating for solutions that expand access to clean electricity and create new
        opportunities for underserved communities.
      </>
    ),
    bodyY: 410,
    portrait: "solar-portrait",
    portraitBox: [748, 133, 536],
    page: "13",
  },
];

/** Official website per initiative — not provided in the design yet. */
const INITIATIVE_URLS: Record<string, string> = {};

function VisitButton({ id, color = "#f5f2e9" }: { id: string; color?: string }) {
  const href = INITIATIVE_URLS[id];
  const className =
    "gb-a gb-f gb-pl gb-btn whitespace-pre bg-[#102f29] max-md:mt-8 max-md:h-12 max-md:w-full max-md:px-4 max-md:text-[13px]";
  const style = { ...at(69, 580, { w: 495, h: 55, fs: 17.8, pl: 17 }), color };
  const label = "VISIT OFFICIAL INITIATIVE WEBSITE  →";
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={className} style={style}>
      {label}
    </a>
  ) : (
    <span className={className} style={style}>
      {label}
    </span>
  );
}

export function InitiativeSlide({ s }: { s: Slide }) {
  const [bx, by, bw, bh] = s.bgBox;
  const [px, py, ps] = s.portraitBox;
  return (
    <section id={s.id} className="gb-s bg-[#102f29] max-md:px-6 max-md:py-16">
      <img
        src={`${IMG}/${s.bg}.webp`}
        alt=""
        loading="lazy"
        className="gb-a gb-img max-md:absolute max-md:inset-0 max-md:h-full max-md:w-full"
        style={at(bx, by, { w: bw, h: bh })}
      />
      <div className="gb-mobile-only absolute inset-0 bg-[#102f29]/60" />
      {s.overlay && (
        <div
          className="gb-a gb-desktop-only bg-[#1c4339]"
          style={{
            ...at(s.overlay.box[0], s.overlay.box[1], { w: s.overlay.box[2], h: s.overlay.box[3] }),
            opacity: s.overlay.opacity,
          }}
        />
      )}
      <div className="max-md:relative">
        {s.eyebrow && (
          <Eyebrow x={69} y={124} className="max-md:mb-3">
            {s.eyebrow}
          </Eyebrow>
        )}
        <h3
          className="gb-a gb-f max-md:text-[32px]"
          style={{ ...at(69, 175, { w: 640, fs: 51 }), color: s.titleColor ?? "#ffffff" }}
        >
          {s.title}
        </h3>
        <p
          className="gb-a gb-f font-bold max-md:mt-3 max-md:text-[19px]"
          style={{ ...at(69, 329, { w: 631, fs: 28.4 }), color: s.subtitleColor ?? "#ffffff" }}
        >
          {s.subtitle}
        </p>
        <p
          className="gb-a gb-f text-white max-md:mt-4 max-md:text-[17px] max-md:leading-[1.5]"
          style={at(69, s.bodyY, { w: 614, fs: 26.1 })}
        >
          {s.body}
        </p>
        <VisitButton id={s.id} color={s.buttonColor} />
      </div>
      <img
        src={`${IMG}/${s.portrait}.webp`}
        alt={`Gies Abdelmonim — ${s.title}`}
        loading="lazy"
        className="gb-a gb-img relative max-md:mt-10 max-md:aspect-square max-md:w-full"
        style={at(px, py, { w: ps, h: ps })}
      />
      <PageFooter footer={s.footer} footerColor="#102f29" page={s.page} />
    </section>
  );
}

export function InitiativeSlides() {
  return (
    <>
      {SLIDES.map((s) => (
        <InitiativeSlide key={s.id} s={s} />
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* SECOTO Magazine                                                     */
/* ------------------------------------------------------------------ */
export function Magazine() {
  return (
    <section id="secoto-magazine" className="gb-s bg-white max-md:px-6 max-md:py-16">
      <h3
        className="gb-a gb-f text-[#102f29] max-md:text-[32px]"
        style={at(69, 175, { w: 640, fs: 51 })}
      >
        SECOTO Magazine
      </h3>
      <p
        className="gb-a gb-f font-bold text-[#102f29] max-md:mt-3 max-md:text-[19px]"
        style={at(69, 329, { w: 631, fs: 28.4 })}
      >
        Digital engagement
      </p>
      <p
        className="gb-a gb-f text-[#202c28] max-md:mt-4 max-md:text-[17px] max-md:leading-[1.5]"
        style={at(69, 410, { w: 614, fs: 26.1 })}
      >
        Believing in the power of communication, <B>Giesalbon</B> advocates for a media platform
        that amplifies environmental stories, celebrates changemakers and connects global audiences
        with meaningful sustainability initiatives.
      </p>
      <VisitButton id="secoto-magazine" />
      <img
        src={`${IMG}/magazine.webp`}
        alt="SECOTO Magazine cover featuring Gies Abdelmonim Ahmed Mohamed — The Greenpreneur"
        loading="lazy"
        className="gb-a gb-img max-md:mx-auto max-md:mt-10 max-md:aspect-[479/617] max-md:w-full max-md:max-w-sm"
        style={at(804, 52, { w: 479, h: 617 })}
      />
      <PageFooter page="14" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */
const MEDIA_CARDS = [
  { x: 69, ix: 82, lx: 94 },
  { x: 491, ix: 505, lx: 517 },
  { x: 913, ix: 927, lx: 939 },
];

export function Media() {
  return (
    <section id="media" className="gb-s bg-[#102f29] max-md:px-6 max-md:py-16">
      <h2
        className="gb-a gb-f text-[#f5f2e9] max-md:text-[32px]"
        style={at(77, 111, { w: 1195, fs: 49.8 })}
      >
        News, insights &amp; conversations
      </h2>
      <p
        className="gb-a gb-f text-[#f5f2e9] max-md:mt-3 max-md:text-[17px]"
        style={at(69, 256, { w: 1195, fs: 22.5 })}
      >
        Official interviews, statements and publications.
      </p>
      <div className="max-md:mt-10 max-md:space-y-10">
        {MEDIA_CARDS.map((c) => (
          <article key={c.x}>
            <div
              className="gb-a bg-[#d4ded5] max-md:relative max-md:aspect-[393/226] max-md:p-[3.5%]"
              style={at(c.x, 324, { w: 393, h: 226 })}
            >
              <div className="gb-mobile-only flex h-full items-center justify-center bg-[#b9c9be] text-[15px] text-[#102f29]">
                MEDIA THUMBNAIL
              </div>
            </div>
            <div
              className="gb-a gb-desktop-only bg-[#b9c9be]"
              style={at(c.ix, 338, { w: 365, h: 199 })}
            />
            <p
              className="gb-a gb-f gb-desktop-only text-center text-[#102f29]"
              style={at(c.lx, 416, { w: 341, fs: 19 })}
            >
              MEDIA THUMBNAIL
            </p>
            <p
              className="gb-a gb-f font-bold text-[#f5f2e9] max-md:mt-4 max-md:text-[19px]"
              style={at(c.x, 572, { w: 393, fs: 23.7 })}
            >
              [Article or interview title]
            </p>
            <p
              className="gb-a gb-f whitespace-pre text-[#c6a66b] max-md:mt-2 max-md:text-[14px]"
              style={at(c.x, 636, { w: 393, fs: 16.6 })}
            >
              {"READ MORE  →"}
            </p>
          </article>
        ))}
      </div>
      <PageFooter footer page="16" />
    </section>
  );
}

