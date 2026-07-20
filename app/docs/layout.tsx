import { Sidebar } from '@/components/Sidebar';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col lg:flex-row">
      <Sidebar />
      <main className="min-w-0 flex-1 px-5 sm:px-8">
        <div className="mx-auto flex max-w-5xl justify-center">{children}</div>
      </main>
    </div>
  );
}
