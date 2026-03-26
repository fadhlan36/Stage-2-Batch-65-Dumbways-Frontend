import { useState } from "react";
import TodoItem from "./components/TodoItem";
import type { Todo } from "./types/todo";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Belajar React", completed: false },
    { id: 2, title: "Belajar Props", completed: false },
    { id: 3, title: "Belajar useState", completed: true },
  ]);

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h1>To-Do List</h1>

        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              title={todo.title}
              completed={todo.completed}
              onToggle={() => toggleTodo(todo.id)}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}