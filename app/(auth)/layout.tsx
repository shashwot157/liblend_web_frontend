export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen bg-white text-gray-900 md:grid-cols-2">
      <section className="flex flex-col justify-center gap-4 bg-[#063830] px-8 py-10 text-white md:px-16">
        <p className="flex items-center gap-3 text-2xl font-bold">
          <span className="rounded-lg bg-[#0B5F57] px-2 py-1" aria-hidden="true">📖</span>
          LibLend
        </p>
        <h1 className="max-w-md text-4xl font-bold md:text-6xl">A library of possibilities</h1>
        <p className="text-white/80">Find a book, reserve it, and return it on time.</p>
      </section>
      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-sm">{children}</div>
      </section>
    </main>
  );
}
