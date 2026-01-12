import React from "react";

function TodoList() {
  return (
    <div className="w-full h-full mt-5 flex flex-col justify-start items-center gap-5 overflow-y-auto todolist-scrollbar">
      <div className="todo-item">
        <p>asdasd</p>
        <button className="todo-item-button">
          <p className="text-xs">Delete</p>
        </button>
      </div>
      <div className="todo-item">
        <p>asdasd</p>
        <button className="todo-item-button">
          <p className="text-xs">Delete</p>
        </button>
      </div>
      <div className="todo-item">
        <p>asdasd</p>
        <button className="todo-item-button">
          <p className="text-xs">Delete</p>
        </button>
      </div>
    </div>
  );
}

export default TodoList;
