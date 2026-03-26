interface TodoItemProps {
  title: string;
  completed: boolean;
  onToggle: () => void;
}

export default function TodoItem({
  title,
  completed,
  onToggle,
}: TodoItemProps) {
  return (
    <li
      onClick={onToggle}
      className={completed ? "todo completed" : "todo"}
    >
      {title}
    </li>
  );
}