import { Sidebar } from '@/components/Sidebar';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col px-5 md:flex-row md:gap-12">
      <Sidebar />
      {children}
    </div>
  );
}
