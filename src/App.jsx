import { useState } from "react";
import "./App2.css";



function counter(){

  const [count, setCount] = useState(10);



  function increase(){
    let newCount = count + 1;
    setCount(newCount);
  }


  function decrease(){
    let newCount = count - 1;
    setCount(newCount);
  }

return (

 <div class="counter">
      <button id="decrease" aria-label="Decrease count" onClick={decrease}>-</button>
      <div id="count">{count}</div>
      <button id="increase" aria-label="Increase count" onClick={increase}>+</button>
    </div>

);


}



function App1() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

 
  function addTodo() {
    if (task === "") {
      return;
    }

    setTodos([...todos, task]);
    setTask("");
  }

  
  function deleteTodo(index) {
    const newTodos = todos.filter((todo, i) => i !== index);
    setTodos(newTodos);
  }

  return (
    <div className="container">
      <h1>My Todo List App 1</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter a task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span>{todo}</span>

            <button onClick={() => deleteTodo(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default counter;