import type { ReactNode } from "react";

type MainLayoutProps = {
  children: ReactNode;
  className?: string;
};

function MainLayout({ children, className = "" }: MainLayoutProps) {
  return (
    <main className={`min-h-screen w-full bg-white ${className}`}>
      <div className="mx-auto max-w-[1440px] mobile-container">
        {children}
      </div>
    </main>
  );
}

export default MainLayout;