import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ImageFallbackProps {
  icon: LucideIcon;
  className?: string;
}

export function ImageFallback({ icon: Icon, className }: ImageFallbackProps) {
  return (
    <div className={cn(
      'w-full h-full flex items-center justify-center relative overflow-hidden',
      'bg-gradient-to-br from-[#0A1628] to-[#0D1F35]',
      className
    )}>
      {/* Subtle radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-50" />
      
      {/* Icon */}
      <Icon className="w-12 h-12 text-primary/20 relative z-10" strokeWidth={1.5} />
    </div>
  );
}
