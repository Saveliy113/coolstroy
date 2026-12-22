import Image from "next/image";
import { cn } from "@/lib/utils";

export interface PhotoTileProps {
  src: string;
  alt: string;
  label: string;
  code?: string;
  sizes?: string;
  className?: string;
}

export function PhotoTile({
  src,
  alt,
  label,
  code,
  sizes = "(max-width: 640px) 50vw, 240px",
  className,
}: PhotoTileProps) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[2px] bg-surface-2",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-600 ease-mech group-hover:scale-105 motion-reduce:group-hover:scale-100"
      />
      <figcaption className="absolute bottom-2 left-2 flex items-baseline gap-1.5 rounded-control bg-background px-2 py-1.5 font-display text-[12px] font-semibold uppercase leading-none tracking-[0.06em] text-text-1 transition-colors duration-150 ease-mech group-hover:bg-accent group-hover:text-on-accent">
        {code && (
          <span className="text-text-3 group-hover:text-inherit">{code}</span>
        )}
        {label}
      </figcaption>
    </figure>
  );
}
