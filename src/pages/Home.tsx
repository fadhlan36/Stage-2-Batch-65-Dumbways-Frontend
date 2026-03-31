export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-xl rounded-2xl bg-white p-10 shadow-xl text-center border">
        <h1 className="text-4xl font-bold mb-4">Welcome Home</h1>

        <p className="text-muted-foreground text-lg leading-relaxed">
          This is your homepage. Explore posts, navigate through pages, and
          build your routing project beautifully.
        </p>

        <div className="mt-6 text-sm text-slate-500">
          Built with React + TypeScript + Tailwind CSS
        </div>
      </div>
    </div>
  );
}
