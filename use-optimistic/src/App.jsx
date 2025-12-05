import { useEffect, useOptimistic, useState } from "react";
import "./App.css";
import { getTodos, addTodo } from "./api/todo";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [optimisticTodo, setOptimisticTodo] = useOptimistic(todos);
  useEffect(() => {
    getTodos().then((todos) => {
      setTodos(todos);
    });
  }, []);

  const addNewTodo = async () => {
    setOptimisticTodo([...todos, { id: Date.now(), text: newTodo }]);
    const newTodoRes = await addTodo(newTodo);
    setTodos([...todos, newTodoRes]);
    setNewTodo("");
  };

  return (
    <>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
      <input
        type="text"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyUp={(e) => {
          if (e.key === "Enter") addNewTodo();
        }}
      />
      {/* <button onClick={addNewTodo}>Add</button> */}
    </>
  );
}

export default App;
