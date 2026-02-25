'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, LogOut, User } from 'lucide-react';

export default function CustomerHeader() {
  const router = useRouter();

  const cartItemCount = 10;

  const handleLogout = () => {
    router.push('/auth/login');
  };

  return (
    <header className="bg-background border-b border-border sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={'/'}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">FH</span>
            </div>
            <span className="text-xl font-bold text-foreground">FoodHub</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            href={'/'}
            className="text-muted-foreground hover:text-foreground transition"
          >
            Home
          </Link>
          <Link
            href={'/orders'}
            className="text-muted-foreground hover:text-foreground transition"
          >
            My Orders
          </Link>
          <Link
            href={'/profile'}
            className="text-muted-foreground hover:text-foreground transition"
          >
            Profile
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link href={'/cart'} className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Button>
          </Link>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={20} />
          </Button>
        </div>
      </div>
    </header>
  );
}
