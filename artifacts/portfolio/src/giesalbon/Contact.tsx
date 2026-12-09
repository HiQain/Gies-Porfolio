import { useState, type FormEvent } from "react";
import { PageFooter, at } from "./shared";

/** Social profile links — not provided in the design yet. */
const SOCIAL = {
  x: "",
  linkedin: "",
  instagram: "",
};

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="miter">
        <path d="M1.2 1.6h6.4l15.2 20.8h-6.4Z" />
        <path d="M21.6 1.6 13.9 10.4M10.1 13.7 2.2 22.4" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 26 24" className="h-full w-full" aria-hidden="true">
      <path
        fill="currentColor"
        d="M1.8 0h18.4C21.2 0 22 .8 22 1.8v18.4c0 1-.8 1.8-1.8 1.8H1.8C.8 22 0 21.2 0 20.2V1.8C0 .8.8 0 1.8 0Zm1.9 8.3v10.4h3.4V8.3H3.7Zm1.7-5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 5v10.4h3.4v-5.4c0-1.4.3-2.8 2-2.8 1.7 0 1.7 1.6 1.7 2.9v5.3h3.4v-6c0-2.9-.6-5.2-4-5.2-1.6 0-2.7.9-3.2 1.8V8.3H9.4Z"
      />
      <circle cx="24" cy="21.6" r="1.55" fill="none" stroke="currentColor" strokeWidth="0.35" />
      <text x="24" y="22.3" fontSize="2" textAnchor="middle" fill="currentColor" fontFamily="sans-serif">
        R
      </text>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect x="1.6" y="1.6" width="20.8" height="20.8" rx="5.6" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.9" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="18" cy="6" r="1.35" fill="currentColor" />
    </svg>
  );
}

function Social({
  href,
  label,
  children,
  box,
  className,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  box: [number, number, number, number];
  className: string;
}) {
  const style = at(box[0], box[1], { w: box[2], h: box[3] });
  const cls = `gb-a block text-white ${className}`;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={`${cls} transition-colors hover:text-[#c6a66b]`} style={style}>
      {children}
    </a>
  ) : (
    <span role="img" aria-label={label} className={cls} style={style}>
      {children}
    </span>
  );
}

const CONTACT_DETAILS = [
  { label: "PHONE", value: "+971-582-188-898", href: "tel:+971582188898", x: 69 },
  { label: "EMAIL", value: "giesalbon@gmail.com", href: "mailto:giesalbon@gmail.com", x: 270 },
  { label: "LOCATION", value: "Dubai, UAE", href: "", x: 498 },
];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const fieldCls =
    "gb-a gb-f gb-field gb-pl block max-md:h-14 max-md:w-full max-md:px-4 max-md:text-[16px]";

  return (
    <section id="contact" className="gb-s bg-[#102f29] max-md:px-6 max-md:py-16">
      <div className="gb-a gb-desktop-only bg-[#c6a66b]" style={at(56, 84, { w: 1254, h: 2 })} />
      <h2
        className="gb-a gb-f text-[#f5f2e9] max-md:text-[44px]"
        style={at(69, 213, { w: 1109, fs: 71.1 })}
      >
        Let’s connect.
      </h2>
      <p
        className="gb-a gb-f text-[#f5f2e9] max-md:mt-4 max-md:text-[20px]"
        style={at(69, 350, { w: 640, fs: 32 })}
      >
        For institutional enquiries, partnerships and media opportunities.
      </p>

      {/* Direct contact details (carried over from the previous site) */}
      <dl className="max-md:mt-8 max-md:space-y-4">
        {CONTACT_DETAILS.map((d) => (
          <div key={d.label}>
            <dt
              className="gb-a gb-f font-bold tracking-[0.06em] text-[#c6a66b] max-md:text-[12px]"
              style={at(d.x, 462, { fs: 13.5 })}
            >
              {d.label}
            </dt>
            <dd
              className="gb-a gb-f m-0 text-[#f5f2e9] max-md:mt-1 max-md:text-[17px]"
              style={at(d.x, 484, { fs: 19 })}
            >
              {d.href ? (
                <a href={d.href} className="transition-colors hover:text-[#c6a66b]">
                  {d.value}
                </a>
              ) : (
                d.value
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className="max-md:mt-8 max-md:flex max-md:gap-6 max-md:[&>*]:!h-12 max-md:[&>*]:!w-12">
        <Social href={SOCIAL.x} label="X (Twitter)" box={[72, 600, 78, 80]} className="">
          <XIcon />
        </Social>
        <Social href={SOCIAL.linkedin} label="LinkedIn" box={[198, 582, 119, 100]} className="max-md:!w-14">
          <LinkedInIcon />
        </Social>
        <Social href={SOCIAL.instagram} label="Instagram" box={[360, 580, 101, 101]} className="">
          <InstagramIcon />
        </Social>
      </div>

      {/* Enquiry panel: coordinates inside are relative to the panel (768, 171) */}
      <form
        name="enquiry"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={onSubmit}
        className="gb-a bg-[#1c4339] max-md:mt-12 max-md:flex max-md:flex-col max-md:gap-4 max-md:p-6"
        style={at(768, 171, { w: 529, h: 495 })}
      >
        <input type="hidden" name="form-name" value="enquiry" />
        <p hidden>
          <label>
            Don’t fill this out: <input name="bot-field" />
          </label>
        </p>
        <p
          className="gb-a gb-f font-bold text-[#f5f2e9] max-md:mb-2 max-md:text-[20px]"
          style={at(34, 34, { w: 461, fs: 27.3 })}
        >
          SEND AN ENQUIRY
        </p>
        <label className="sr-only" htmlFor="gb-name">Full name</label>
        <input
          id="gb-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
          className={fieldCls}
          style={at(34, 111, { w: 461, h: 64, fs: 20.1, pl: 18 })}
        />
        <label className="sr-only" htmlFor="gb-email">Email address</label>
        <input
          id="gb-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className={fieldCls}
          style={at(34, 200, { w: 461, h: 64, fs: 20.1, pl: 18 })}
        />
        <label className="sr-only" htmlFor="gb-message">Message</label>
        <textarea
          id="gb-message"
          name="message"
          required
          placeholder="Message"
          className={`${fieldCls} md:pt-[calc(19*var(--u))] max-md:!h-32 max-md:py-4`}
          style={at(34, 290, { w: 461, h: 64, fs: 20.1, pl: 18 })}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="gb-a gb-f gb-pl gb-btn cursor-pointer bg-[#c6a66b] text-[#102f29] disabled:opacity-70 max-md:h-12 max-md:px-4 max-md:text-[14px]"
          style={at(34, 396, { w: 461, h: 55, fs: 17.8, pl: 18 })}
        >
          {status === "sending" ? "SENDING…" : "SEND MESSAGE"}
        </button>
        {(status === "sent" || status === "error") && (
          <p
            role="status"
            className="gb-a gb-f text-[#f5f2e9] max-md:text-[14px]"
            style={at(34, 460, { w: 461, fs: 15 })}
          >
            {status === "sent"
              ? "Thank you — your message has been sent."
              : "Sorry, the message could not be sent. Please try again later."}
          </p>
        )}
      </form>

      <PageFooter footer page="17" />
    </section>
  );
}
