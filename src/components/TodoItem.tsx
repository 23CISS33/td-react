import type { Todo } from "../types/todos"

interface TodoItemProps {
    todo: Todo;
    onCompleteChange?: (id: number, completed: boolean) => void;
}
export default function TodoItem({todo , onCompleteChange}: TodoItemProps) {
  return (
    <div>
        <label className="flex items-center gap-2 border bg-white hover:bg-slate-50">
          <input 
          type="checkbox" 
          checked={todo.completed}
          onChange={(e) => onCompleteChange?.(todo.id, e.target.checked)}
          className="scale-125"
          />
          <span className={todo.completed ? "line-through text-gray-400" : ""}>
            {todo.title}
          </span>
        </label>
    </div>
  
  );
}