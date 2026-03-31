import * as React from "react";

export function Card(props: React.HTMLAttributes<HTMLDivElement>) { // props = data yang dikirim dari luar
  return (
    <div className="rounded-xl border bg-white shadow-sm p-6" {...props} /> // ambil semua isi yang dikirim
  );
}

export function CardHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="mb-4" {...props} />;
}

export function CardTitle(props: React.HTMLAttributes<HTMLDivElement>) {
  return <h2 className="text-lg font-semibold" {...props} />;
}

export function CardDescription(props: React.HTMLAttributes<HTMLDivElement>) {
  return <p className="text-sm text-gray-500" {...props} />;
}

export function CardContent(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="mt-4" {...props} />;
}

export function CardFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  return <div className="mt-4 flex items-center" {...props} />;
}
