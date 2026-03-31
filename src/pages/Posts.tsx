import { Link, Outlet } from "react-router-dom";

const posts = [
  { id: 1, title: "First Posts" },
  { id: 2, title: "Second Posts" },
  { id: 3, title: "Third Posts" },
];

export default function Posts() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-xl">
        <h1 className="mb-8 text-center text-4xl font-bold">Posts</h1>

        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={post.id.toString()}
              className="block rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold">{post.title}</p>
                  <p className="text-sm text-muted-foreground">
                    Click to view post detail
                  </p>
                </div>

                <span className="text-sm font-mono text-muted-foreground">
                  #{post.id}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
