import { useBrand } from '../context/BrandContext';
import { BRAND_NAME } from '../data/content';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
  className?: string;
}

export function BrandLogo({ variant = 'header', className = '' }: BrandLogoProps) {
  const { brand } = useBrand();
  const isFooter = variant === 'footer';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      {brand.hasCustomLogo && brand.logoUrl ? (
        <img
          src={brand.logoUrl}
          alt={BRAND_NAME}
          referrerPolicy="no-referrer"
          className={
            isFooter
              ? 'h-10 w-auto max-w-[160px] object-contain bg-white rounded-md p-1'
              : 'h-9 w-auto max-w-[140px] object-contain'
          }
        />
      ) : (
        <img
          src="/assets/aistudio/image-gen-_9836c3c5.png"
          alt={BRAND_NAME}
          className={
            isFooter
              ? 'h-11 w-auto max-w-[140px] shrink-0 rounded-lg object-contain'
              : 'h-10 w-auto max-w-[120px] shrink-0 rounded-lg object-contain'
          }
        />
      )}
      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap ${
          isFooter ? 'text-sm sm:text-base text-white' : 'text-sm sm:text-[15px] text-brand-primary'
        }`}
      >
        {BRAND_NAME}
      </span>
    </span>
  );
}
