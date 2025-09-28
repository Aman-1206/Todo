import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null); // track which todo is being edited

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const handleAdd = () => {
    if (todo.trim() === "") return; // prevent empty todo

    if (editId) {
      // If editing, update the existing todo
      const updatedTodos = todos.map(item =>
        item.id === editId ? { ...item, todo } : item
      );
      setTodos(updatedTodos);
      setEditId(null);
    } else {
      // Add new todo
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    }

    setTodo("");
    saveToLS()
  };

  const handleEdit = (id) => {
    const t = todos.find(item => item.id === id);
    setTodo(t.todo);
    setEditId(id); // remember which todo is being edited
    saveToLS()
  };

  const handleDelete = (id) => {
    const newTodos = todos.filter(item => item.id !== id);
    setTodos(newTodos);
    saveToLS()
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
    saveToLS()
  };

  const handleToggle = (index) => {
    const newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS()
  };
  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  return (
    <>
      <Navbar />
      <div className="main">
        <div className="add">
          <input
            placeholder='Add your Todo...'
            value={todo}
            onChange={handleChange}
            type='text'
          />
          <button onClick={handleAdd}>
            {editId ? "Update" : "Save"}
          </button>
        </div>

        <div className="main-hero-text">
          <h1>Your Todos:</h1>
        </div>

        <div className="todos">
          {todos.length === 0 && <div className='Ntodo'>No Todos To Display</div>}

          {todos.map((item, index) => (
            <div className="todo" key={item.id}>
              <input
                type="checkbox"
                checked={item.isCompleted}
                onChange={() => handleToggle(index)}
              />
              <div
                className="text"
                style={{ textDecoration: item.isCompleted ? "line-through" : "none" }}
              >
                {item.todo}
              </div>
              <div className="buttons">
                <button onClick={() => handleEdit(item.id)}>Edit</button>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default App;
