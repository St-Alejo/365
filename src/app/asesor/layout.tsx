import { AdvisorSidebar } from '@/components/advisor/AdvisorSidebar';

export default function AdvisorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AdvisorSidebar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
