import { useState } from "react";
import { useTodo } from "../hooks/useTodo";

export default function TodoForm() {
  const [text, setText] = useState("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // cegah reload halaman
    if (!text.trim()) return; // jangan submit kalau kosong
    createTodo(text.trim()); // Kirim ke Provider
    setText(""); // kosongkan input
  };

  return (
    <form onSubmit={handleSubmit} className="mb-10">
      <div className="flex gap-3 bg-white border border-stone-200 rounded-2xl px-5 py-3 shadow-sm focus-within:border-stone-400 transition-colors">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="add a new task..."
          disabled={loading}
          className="flex-1 bg-transparent outline-none text-base text-stone-700 placeholder:text-stone-300 py-1"
        />
        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="text-sm px-5 py-2 rounded-xl bg-stone-800 text-white disabled:bg-stone-200 disabled:text-stone-400 transition-all cursor-pointer disabled:cursor-default"
        >
          {loading ? "..." : "add"}
        </button>
      </div>
    </form>
  );
}
