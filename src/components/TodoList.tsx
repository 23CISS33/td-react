import TodoItem from "./Todoitem";
import type { Todo } from "../types/todos";

interface TodoListProps {
    todos: Todo[];
    onCompleteChange: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
}

export default function TodoList({ todos, onCompleteChange, onDelete }: TodoListProps) {
    return (
        <div className="space-y-2">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onCompleteChange={onCompleteChange}
                />
            ))}
        </div>
    );
}
