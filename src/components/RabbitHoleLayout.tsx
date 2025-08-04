// src/components/RabbitHoleLayout.tsx
export default function RabbitHoleLayout({ children }: { children: React.ReactNode }) {
    return (
      <div>
        <nav className="p-4 border-b flex justify-between">
          <span className="font-bold">Rabbit Hole</span>
          <div className="space-x-4">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/explore">Explore</a>
          </div>
        </nav>
        <main className="p-6">{children}</main>
      </div>
    );
  }
  