export default function About() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-xl rounded-2xl bg-white p-10 shadow-xl border text-center">
        <h1 className="text-4xl font-bold mb-4">About Page</h1>

        <p className="text-lg text-muted-foreground leading-relaxed">
          This page contains information about the application, its purpose, and
          the technologies used to build it.
        </p>

        <div className="mt-6 text-sm text-slate-500">
          React • TypeScript • Tailwind CSS
        </div>
      </div>
    </div>
  );
}
