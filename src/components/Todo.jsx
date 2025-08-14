import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Todo() {
  const [newItem, setNewItem] = useState("");
  const [items, setItems] = useState([]);
  const [showEdit, setShowEdit] = useState(-1);
  const [updatedText, setUpdatedText] = useState("");

  const navigate = useNavigate();

  function addItem() {
    if (!newItem.trim()) {
      alert("Veuillez ajouter une tâche.");
      return;
    }
    const item = { id: Date.now(), value: newItem.trim() };
    setItems((oldList) => [...oldList, item]);
    setNewItem("");
  }

  function deleteItem(id) {
    setItems((oldList) => oldList.filter((item) => item.id !== id));
  }

  function editItem(id) {
    if (!updatedText.trim()) return;
    setItems((oldList) =>
      oldList.map((item) =>
        item.id === id ? { ...item, value: updatedText.trim() } : item
      )
    );
    setUpdatedText("");
    setShowEdit(-1);
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-purple-300 to-blue-600 p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-lg">
        <h1 className="text-2xl font-bold text-center mb-6">📝 Ma Todo List</h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Ajouter une tâche..."
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            className="flex-1 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addItem}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow transition transform hover:scale-105"
          >
            +
          </button>
        </div>

        
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="bg-gray-100 rounded-lg p-3 flex justify-between items-center shadow-sm transition transform hover:scale-[1.02]"
            >
              {showEdit === item.id ? (
                <div className="flex w-full gap-2">
                  <input
                    type="text"
                    value={updatedText}
                    onChange={(e) => setUpdatedText(e.target.value)}
                    className="flex-1 p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <button
                    onClick={() => editItem(item.id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded-lg transition"
                  >
                    ✔
                  </button>
                </div>
              ) : (
                <>
                  <span className="flex-1">{item.value}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setShowEdit(item.id);
                        setUpdatedText(item.value);
                      }}
                      className="text-yellow-500 hover:text-yellow-600 transition"
                    >
                      ✏
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-red-500 hover:text-red-600 transition"
                    >
                      ❌
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>

        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full sm:w-2/4 mx-auto block bg-gray-700 hover:bg-gray-800 text-white py-3 rounded-lg cursor-pointer transition transform hover:scale-105"
        >
          ⬅ Retour
        </button>
      </div>
    </div>
  );
}

export default Todo;
