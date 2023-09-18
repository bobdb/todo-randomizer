import InputTodo from "./components/InputTodo";
import ListTodos from "./components/ListTodos";
import RandomizerButton from "./components/RandomizerButton";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <div className="container mt-5">
        <InputTodo />
        <RandomizerButton />
        <ListTodos />
      </div>
    </>
  );
}

export default App;
