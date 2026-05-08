import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AppSidebar } from './AppSidebar';
import { AppHeader } from './AppHeader';
import { useIsMobile } from '@/hooks/use-mobile';

export const AppLayout = () => {
  const isMobile = useIsMobile();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Ambient gradients (sutis no tema claro) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,15,18,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(15,15,18,0.025) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          className="absolute -top-40 left-1/3 h-[500px] w-[800px] rounded-full opacity-25 blur-[140px]"
          style={{ background: 'radial-gradient(circle, hsl(var(--primary) / 0.18), transparent 60%)' }}
        />
        <div
          className="absolute right-[-10%] top-[40%] h-[400px] w-[400px] rounded-full opacity-20 blur-[120px]"
          style={{ background: 'radial-gradient(circle, hsl(var(--accent) / 0.18), transparent 60%)' }}
        />
      </div>
      <AppSidebar isMobile={isMobile} open={mobileNavOpen} onOpenChange={setMobileNavOpen} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <AppHeader isMobile={isMobile} onMenuClick={() => setMobileNavOpen(true)} />
        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
