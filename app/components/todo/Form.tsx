import React from "react";
import Header from "./Header";
import Input from "./Input";
import TodoList from "./TodoList";

function Form() {
  return (
    <div className="min-w-xl h-200 flex flex-col items-center form-bg">
      <Header />
      <Input />
      <TodoList />
    </div>
  );
}

export default Form;
