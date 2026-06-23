import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // buscar tarefas
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.log("Erro ao buscar tarefas:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // criar tarefa
  const addTask = async () => {
    if (!title.trim()) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  // deletar tarefa
  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  // iniciar edição
  const startEdit = (task) => {
    setEditingId(task._id);
    setTitle(task.title);
  };

  // salvar edição
  const updateTask = async () => {
    await fetch(`${API_URL}/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    setEditingId(null);
    fetchTasks();
  };

  return (
    <div className="app">
      <h1>To Do List</h1>

      {/* input */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nova Tarefa..."
      />

      {/* button add / update */}
      {editingId ? (
        <button onClick={updateTask}>Atualizar</button>
      ) : (
        <button onClick={addTask}>Adicionar</button>
      )}

      {/* loading */}
      {loading && <p>Carregando...</p>}

{/* list */}
<ul className="task-list">
  {tasks.map((task) => (
    <li key={task._id} className="task">
      <span>{task.title}</span>

      <div>
        <button onClick={() => startEdit(task)}>Editar</button>
        <button onClick={() => deleteTask(task._id)}>Deletar</button>
      </div>
    </li>
  ))}
</ul>
    </div>
  );
}