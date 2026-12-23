import Image from "next/image";

export interface ProjectCardProps {
  src: string;
  alt: string;
  tag: string;
  title: string;
  description: string;
}

export function ProjectCard({
  src,
  alt,
  tag,
  title,
  description,
}: ProjectCardProps) {
  return (
    <figure className="curve-card group relative overflow-hidden rounded-component bg-surface-2">
      <Image
        src={src}
        alt={alt}
        fill
        draggable={false}
        sizes="(max-width: 639px) 220px, 300px"
        className="object-cover transition-transform duration-280 ease-mech group-hover:scale-[1.03] motion-reduce:group-hover:scale-100"
      />
      <figcaption className="absolute bottom-0 left-0 right-[15%] rounded-tr-component bg-inverse px-md pt-md pb-[14px] text-inverse-text">
        <span className="absolute -top-[13px] left-md h-[26px] rounded-pill bg-accent px-2.5 font-display text-[12px] font-semibold uppercase leading-[26px] tracking-[0.06em] text-on-accent">
          {tag}
        </span>
        <h3 className="mb-2 border-b border-inverse-line pb-2.5 font-display text-[18px] font-semibold uppercase leading-[1.2]">
          {title}
        </h3>
        <p className="text-[13px] leading-[1.4] text-text-4">{description}</p>
      </figcaption>
    </figure>
  );
}
