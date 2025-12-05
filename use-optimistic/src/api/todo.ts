const getTodos = async () => {
  return fetch("http://localhost:8080/api/todos").then((res) => res.json());
};

const addTodo = async (text: string) => {
  const response = await fetch("http://localhost:8080/api/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error("Failed to add todo");
  }
  return response.json();
};

export { getTodos, addTodo };
