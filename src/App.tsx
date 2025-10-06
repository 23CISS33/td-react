import { useState } from "react";
import TodoItem from "./components/Todoitem";
import AddTodoForm from "./components/AddTodoForm";
import { dummyData } from "./data/todos";


function App() {
  const [todos, setTodos] = useState (dummyData);
  function setTodoCompleted(id: number, completed: boolean) {
    setTodos(prevTodos => prevTodos.map(todo => todo.id === id ? { ...todo, completed } : todo));
    alert(`Todo with id ${id} is now: ${completed ? "completed" : "not completed"}`);
  }
function addTodo(title: string) {
  setTodos(prevTodos => [...prevTodos, { id: Date.now(), title, completed: false }]);
}

  return (
    <main className="py-10 h-screen space-y-5">
      <h1 className=" font-bold text-3xl text-center">Your Todos</h1>
      <div className="max-w-lg mx-auto bg-slate-100 p-5 space-y-6">
        <AddTodoForm onSubmit={addTodo} />
        <div className= "space-y-2">
        {todos.map(todo => (
         <TodoItem
         key={todo.id}
          todo={todo}
         onCompleteChange={setTodoCompleted}
        /> ))}
        </div>
      </div>
    </main>
  );
}

export default App;
