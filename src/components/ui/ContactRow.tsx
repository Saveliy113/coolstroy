import type { ReactNode } from "react";

export interface ContactRowProps {
  label: string;
  value: string;
  icon: ReactNode;
  href?: string;
  external?: boolean;
}

export function ContactRow({
  label,
  value,
  icon,
  href,
  external = false,
}: ContactRowProps) {
  const content = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-component bg-inverse-raised">
        {icon}
      </span>
      <span>
        <small className="mb-0.5 block font-display text-[12px] font-medium uppercase leading-[1.2] tracking-[0.06em] text-text-4">
          {label}
        </small>
        <b className="font-display text-[18px] font-semibold leading-[1.2] tabular-nums">
          {value}
        </b>
      </span>
    </>
  );

  const rowClass =
    "flex items-center gap-md border-t border-inverse-line py-md last-of-type:border-b last-of-type:border-inverse-line text-inherit no-underline transition-colors duration-150 ease-mech";

  if (!href) {
    return <div className={rowClass}>{content}</div>;
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${rowClass} hover:text-accent`}
    >
      {content}
    </a>
  );
}
