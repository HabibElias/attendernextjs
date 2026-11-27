import Image from 'next/image';
import Link from 'next/link';

type BrandVariant = 'horizontal' | 'stacked' | 'icon';
type BrandTheme = 'color' | 'white';

interface BrandProps {
  variant?: BrandVariant;
  theme?: BrandTheme;
  className?: string;
  priority?: boolean;
  href?: string;
}

const BRAND_SVGS: Record<
  BrandVariant,
  Record<
    BrandTheme,
    { src: string; width: number; height: number; className: string }
  >
> = {
  icon: {
    color: {
      src: '/images/brand/attender-icon-blue.svg',
      width: 36,
      height: 36,
      className: 'brand-image h-9 w-9',
    },
    white: {
      src: '/images/brand/attender-icon-white.svg',
      width: 36,
      height: 36,
      className: 'brand-image h-9 w-9',
    },
  },
  stacked: {
    color: {
      src: '/images/brand/attender-logo-stacked.svg',
      width: 160,
      height: 120,
      className: 'brand-image h-auto w-[150px]',
    },
    white: {
      src: '/images/brand/attender-logo-stacked-white.svg',
      width: 160,
      height: 120,
      className: 'brand-image h-auto w-[150px]',
    },
  },
  horizontal: {
    color: {
      src: '/images/brand/attender-logo-horizontal.svg',
      width: 180,
      height: 38,
      className: 'brand-image h-9 w-auto',
    },
    white: {
      src: '/images/brand/attender-logo-horizontal-white.svg',
      width: 180,
      height: 38,
      className: 'brand-image h-9 w-auto',
    },
  },
};

export function Brand({
  variant = 'horizontal',
  theme = 'color',
  className = '',
  priority = false,
  href = '/',
}: BrandProps) {
  const lightAsset = BRAND_SVGS[variant][theme];
  const darkAsset = BRAND_SVGS[variant].white;
  const layout =
    variant === 'stacked' ? 'flex-col items-center text-center' : '';

  return (
    <Link
      href={href}
      className={`brand ${layout} ${className}`.trim()}
      aria-label={
        href === '/dashboard' ? 'Attender Dashboard' : 'Attender Home'
      }
    >
      <Image
        src={lightAsset.src}
        alt="Attender"
        width={lightAsset.width}
        height={lightAsset.height}
        priority={priority}
        className={`${lightAsset.className} ${theme === 'color' ? 'theme-only-light' : ''}`.trim()}
      />
      {theme === 'color' && (
        <Image
          src={darkAsset.src}
          alt="Attender"
          width={darkAsset.width}
          height={darkAsset.height}
          priority={priority}
          className={`${darkAsset.className} theme-only-dark`}
        />
      )}
    </Link>
  );
}
