import { useState } from "react";

function TodoList({ todos, toggleTodo, deleteTodo }) {

  const [openDetail, setOpenDetail] = useState(null);

  const handleOpenDetail = (index) => {
    setOpenDetail(openDetail === index ? null : index);
  }
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleTodo(index)}
          />
          <div style={{ flex: 1, marginLeft: "8px" }}>
            <span
              style={{
                
                textDecoration: todo.completed ? "line-through" : "none",
                fontWeight: "bold",
              }}
            >
              {todo.text}
            </span>


            {openDetail === index && (
              <p style={{marginTop:'5px', color: '#660', fontSize:'14px'}}>
                {todo.detail || 'tidak ada detail'}
              </p>
            )}
          </div>
          
          <div className="flex">
            <button
            style={{marginLeft:'10px', width:'auto'}}
            onClick={() => handleOpenDetail(index)}
            >
              {openDetail === index ? 'Tutup' : 'Detail' }
            </button>

            <button style={{marginLeft:'10px', width:'auto'}} onClick={() => deleteTodo(index)}>Hapus</button>
          </div>

        </li>
      ))}
    </ul>
  );
}

export default TodoList;
