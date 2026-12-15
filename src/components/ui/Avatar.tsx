type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "size-8 text-xs",
  sm: "size-9 text-sm",
  md: "size-11 text-base",
  lg: "size-16 text-xl",
  xl: "size-20 text-2xl",
};

type AvatarProps = {
  readonly name: string;
  readonly src?: string | null;
  readonly size?: AvatarSize;
  readonly tone?: "default" | "onDark";
  readonly className?: string;
};

export function initialsFor(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2);
  if (parts.length === 0) {
    return "?";
  }
  return parts.map((part) => part.charAt(0).toUpperCase()).join("");
}

export function Avatar({ name, src, size = "md", tone = "default", className = "" }: AvatarProps) {
  const base = `inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${SIZE_CLASSES[size]} ${className}`.trim();

  if (src) {
    return (
      <img
        alt=""
        className={`${base} bg-campus-mist object-cover`}
        decoding="async"
        src={src}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={`${base} font-semibold ring-1 ${
        tone === "onDark"
          ? "bg-white/10 text-white ring-white/15"
          : "bg-brand-50 text-brand-700 ring-brand-100"
      }`}
    >
      {initialsFor(name)}
    </span>
  );
}
