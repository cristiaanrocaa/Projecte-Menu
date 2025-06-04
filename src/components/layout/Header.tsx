import Link from 'next/link';
import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Home, CookingPot, MessagesSquare } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Inicio', icon: <Home /> },
  { href: '/recommendations', label: 'Recomendaciones', icon: <CookingPot /> },
  { href: '/chat', label: 'Chat IA', icon: <MessagesSquare /> },
];

const Header = () => {
  return (
    <header className="bg-card shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Logo />
        <nav>
          <ul className="flex items-center space-x-2 sm:space-x-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Button variant="ghost" asChild className="text-foreground hover:bg-accent/20 hover:text-accent-foreground transition-colors duration-300">
                  <Link href={link.href} className="flex items-center gap-2 p-2">
                    <span className="sm:hidden">{link.icon}</span>
                    <span className="hidden sm:inline">{link.label}</span>
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
