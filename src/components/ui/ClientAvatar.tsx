import Image from "next/image";

interface ClientAvatarProps {
  name: string;
  initials: string;
  avatar?: string;
  accentClass: string;
  sizeClass?: string;
  ringClass?: string;
}

/**
 * Circular client avatar: displays the real Instagram profile picture once saved
 * into `public/clients/` and referenced in `src/content/site.ts`; otherwise
 * renders a crisp HVD brand-token monogram circle (never invented faces).
 */
export function ClientAvatar({
  name,
  initials,
  avatar,
  accentClass,
  sizeClass = "h-10 w-10 text-xs",
  ringClass = "border-2 border-charcoal",
}: ClientAvatarProps) {
  if (avatar) {
    return (
      <span
        className={`relative inline-flex shrink-0 overflow-hidden rounded-full bg-charcoal ${sizeClass} ${ringClass}`}
      >
        <Image
          src={avatar}
          alt={name}
          fill
          sizes="48px"
          className="object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-display leading-none tracking-tight uppercase ${sizeClass} ${ringClass} ${accentClass}`}
    >
      {initials}
    </span>
  );
}
