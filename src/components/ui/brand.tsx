import Image from 'next/image';
import Link from 'next/link';

type BrandVariant = 'horizontal' | 'stacked' | 'icon';
type BrandTheme = 'color' | 'white';

interface BrandProps {
  variant?: BrandVariant;
  theme?: BrandTheme;
  className?: string;
  priority?: boolean;
}

const BRAND_IMAGES: Record<
  BrandVariant,
  Record<
    BrandTheme,
    { src: string; width: number; height: number; className: string }
  >
> = {
  icon: {
    color: {
      src: '/images/brand/attender-icon-blue-512.png',
      width: 36,
      height: 36,
      className: 'brand-image h-9 w-9',
    },
    white: {
      src: '/images/brand/attender-icon-white-512.png',
      width: 36,
      height: 36,
      className: 'brand-image h-9 w-9',
    },
  },
  stacked: {
    color: {
      src: '/images/brand/attender-primary-color.png',
      width: 180,
      height: 68,
      className: 'brand-image h-auto w-[180px]',
    },
    white: {
      src: '/images/brand/attender-primary-white.png',
      width: 180,
      height: 68,
      className: 'brand-image h-auto w-[180px]',
    },
  },
  horizontal: {
    color: {
      src: '/images/brand/attender-secondary-color.png',
      width: 160,
      height: 36,
      className: 'brand-image h-8 w-auto',
    },
    white: {
      src: '/images/brand/attender-secondary-white.png',
      width: 160,
      height: 36,
      className: 'brand-image h-8 w-auto',
    },
  },
};

export function Brand({
  variant = 'horizontal',
  theme = 'color',
  className = '',
  priority = false,
}: BrandProps) {
  const asset = BRAND_IMAGES[variant][theme];
  const layout =
    variant === 'stacked' ? 'flex-col items-center text-center' : '';

  return (
    <Link
      href="/"
      className={`brand ${layout} ${className}`.trim()}
      aria-label="Attender Home"
    >
      <Image
        src={asset.src}
        alt="Attender"
        width={asset.width}
        height={asset.height}
        priority={priority}
        className={asset.className}
      />
    </Link>
  );
}
