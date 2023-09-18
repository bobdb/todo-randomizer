import { useEffect, useRef, useState } from "react";
import Button from "react-bootstrap/Button";

const InputTodo = () => {
  const [description, setDescription] = useState("");

  const inputReference = useRef(null);
  useEffect(() => {
    inputReference.current.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = { description };
      await fetch("http://localhost:3000/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      window.location.assign("/");
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <>
      <h1 className="text-center mt-5">Bob's Todo List With Randomizer</h1>
      <form
        className="d-flex mt-5"
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <input
          type="text"
          className="form-control"
          value={description}
          ref={inputReference}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button variant="primary" type="submit">
          Add
        </Button>
      </form>
    </>
  );
};

export default InputTodo;
