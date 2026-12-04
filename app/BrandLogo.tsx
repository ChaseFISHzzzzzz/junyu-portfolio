import Image from 'next/image';

export function BrandLogo() {
  return (
    <span className="brand-emblem" aria-hidden="true">
      <Image
        unoptimized
        className="brand-emblem-art"
        src="/assets/junyu-silver-mark.webp"
        alt=""
        width={1254}
        height={1254}
      />
    </span>
  );
}
