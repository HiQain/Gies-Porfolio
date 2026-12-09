import type { CSSProperties, ReactNode } from "react";

/** Asset base for images exported from the Canva design. */
export const IMG = "/images/giesalbon";

type Box = { w?: number; h?: number; fs?: number; gap?: number; pl?: number };

/**
 * Desktop position in design pixels (1366px canvas). Use with className "gb-a"
 * (and "gb-f" when fs is given). Has no effect below 768px.
 */
export function at(x: number, y: number, box: Box = {}): CSSProperties {
  const style: Record<string, number> = { "--x": x, "--y": y };
  if (box.w != null) style["--w"] = box.w;
  if (box.h != null) style["--hh"] = box.h;
  if (box.fs != null) style["--fs"] = box.fs;
  if (box.gap != null) style["--gap"] = box.gap;
  if (box.pl != null) style["--pl"] = box.pl;
  return style as CSSProperties;
}

/** Desktop font size only (className "gb-f"). */
export function fs(size: number): CSSProperties {
  return { "--fs": size } as CSSProperties;
}

/** Section height in design pixels (default 768). */
export function sectionH(h: number): CSSProperties {
  return { "--h": h } as CSSProperties;
}

export const LEAF_PATH =
  "M23.4 23.4C22.6 36.6 12.5 46.7 0 47 .2 34.4 10.3 24.2 23.4 23.4ZM23.4 23.4C36.6 24.2 46.7 34.4 47 47 34.4 46.7 24.2 36.6 23.4 23.4ZM0 0C12.5.2 22.6 10.3 23.4 23.4 10.3 22.6.2 12.5 0 0ZM47 0C46.7 12.5 36.6 22.6 23.4 23.4 24.2 10.3 34.4.2 47 0Z";

export function Leaf({
  color,
  className = "",
  style,
}: {
  color: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 47 47"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d={LEAF_PATH} fill={color} />
    </svg>
  );
}

/** "GIES ABDELMONIM AHMED MOHAMED / PERSONAL WEBSITE" line + page number. */
export function PageFooter({
  page,
  footer,
  footerColor = "#f5f2e9",
}: {
  page?: string;
  footer?: boolean;
  footerColor?: string;
}) {
  return (
    <>
      {footer && (
        <p
          className="gb-a gb-f gb-desktop-only whitespace-pre"
          style={{ ...at(56, 730, { w: 1024, fs: 11.9 }), color: footerColor }}
        >
          {"GIES ABDELMONIM AHMED MOHAMED   /   PERSONAL WEBSITE"}
        </p>
      )}
      {page && (
        <p
          className="gb-a gb-f gb-desktop-only"
          style={{ ...at(1238, 725, { w: 68, fs: 15.4 }), color: "#c6a66b" }}
        >
          {page}
        </p>
      )}
    </>
  );
}

export function Eyebrow({
  children,
  x,
  y,
  className = "",
}: {
  children: ReactNode;
  x: number;
  y: number;
  className?: string;
}) {
  return (
    <p
      className={`gb-a gb-f font-bold text-[#c6a66b] max-md:text-[13px] max-md:tracking-[0.04em] ${className}`}
      style={at(x, y, { fs: 16.6 })}
    >
      {children}
    </p>
  );
}
