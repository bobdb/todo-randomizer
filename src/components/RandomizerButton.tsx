import { useState } from "react";
import { Button } from "react-bootstrap";

interface MotivatedTodo {
  todo: string;
  quote: string;
  author: string;
}

const RandomizerButton = () => {
  const [result, setResult] = useState<MotivatedTodo | null>(null);

  const pickRandom = async () => {
    try {
      const response = await fetch("http://localhost:8080/endnote/random-todo-with-motivation");
      const data = await response.json();
      setResult(data);
    } catch (e: any) {
      console.error(e.message);
    }
  };

  return (
    <>
      <div className="mt-5 d-flex justify-content-center">
        <Button variant="success" onClick={pickRandom}>Pick a Random Task</Button>
      </div>
      {result && (
        <div className="mt-3 text-center">
          <p><strong>{result.todo}</strong></p>
          <p><em>"{result.quote}"</em> — {result.author}</p>
        </div>
      )}
    </>
  );
};

export default RandomizerButton;
