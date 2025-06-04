import { UtensilsCrossed } from 'lucide-react';
import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/90 transition-colors duration-300 ease-in-out" aria-label="MenuSage Inicio">
      <UtensilsCrossed className="h-7 w-7 sm:h-8 sm:w-8" />
      <span className="text-xl sm:text-2xl font-headline font-semibold">MenuSage</span>
    </Link>
  );
};

export default Logo;
