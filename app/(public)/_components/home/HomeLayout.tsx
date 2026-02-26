import { Sidebar } from './Sidebar';
import { MobileFilterSheet } from './MobileFilterSheet';

type HomeLayoutProps = {
  children: React.ReactNode;
};

export default function HomeLayout({ children }: HomeLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        {/* Mobile: filter trigger row */}
        <div className="flex items-center justify-between mb-4 lg:hidden">
          <h1 className="text-lg font-bold text-foreground">Restaurants</h1>
          <MobileFilterSheet />
        </div>

        {/* Desktop: sidebar + content side by side */}
        <div className="flex gap-8 items-start">
          {/* Sidebar — desktop only */}
          <div className="hidden lg:block w-64 shrink-0 sticky top-20 h-fit">
            <Sidebar />
          </div>
          {/* Main content */}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </main>
    </div>
  );
}
