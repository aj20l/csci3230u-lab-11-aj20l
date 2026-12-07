import { useState } from "react";

// <form onSubmit={handleSubmit}>: an <input name="text" placeholder="Add a todo…"> + an "Add" button

export default function AddTodoForm({ onAdd }) {
const [text, setText] = useState("");
// <input value={text} onChange={(e) => setText(e.target.value)} … />
// on submit: onAdd(text.trim()), then setText("")


function handleSubmit(event) {
  event.preventDefault();
  //const input = event.target.elements.text;
  // …call onAdd with input.value (trimmed), then input.value = ""
  const value = text.trim();



  if (!value) return;

  onAdd(value);
  setText("");
}
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="text"
        placeholder="add a todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}
