import { useState, useEffect } from "react";

const ListTodos = () => {
  const [todos, setTodos] = useState<string[]>([]);

  const getTodos = async () => {
    try {
      const response = await fetch("http://localhost:8080/endnote/onenote-list");
      const jsonData = await response.json();
      setTodos(jsonData);
    } catch (e: any) {
      console.error(e.message);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <>
      <table className="table mt-5 text-center">
        <thead>
          <tr>
            <th scope="col">Description</th>
          </tr>
        </thead>

        <tbody>
          {todos.map((todo, index) => (
            <tr key={index}>
              <td>{todo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default ListTodos;
