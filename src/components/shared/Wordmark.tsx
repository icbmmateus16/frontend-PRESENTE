import { cn } from '@/lib/utils';

interface WordmarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  /** se true, aplica gradient no ponto final */
  gradientDot?: boolean;
}

const sizeMap = {
  sm: 'text-[15px]',
  md: 'text-[17px]',
  lg: 'text-[20px]',
};

export const Wordmark = ({ size = 'md', className, gradientDot = true }: WordmarkProps) => (
  <span
    className={cn(
      'font-display font-extrabold tracking-[-0.04em] text-foreground',
      sizeMap[size],
      className,
    )}
  >
    PRESENTE
    <span className={gradientDot ? 'text-gradient-brand' : 'text-accent'}>!</span>
  </span>
);
