import React from "react";

function Form() {
  return (
    <div className="min-w-xl min-h-200 flex flex-col items-center bg-DarkBackground form-bg">
      <h1 className="text-2xl font-bold mb-4 text-DarkTextPrimary">Todo App</h1>
      <div className="flex flex-row justify-center items-end gap-5">
        <div>
          <label
            htmlFor="first_name"
            className="block mb-2.5 text-sm font-medium text-heading text-DarkTextPrimary"
          >
            First name
          </label>
          <input
            type="text"
            id="first_name"
            className="bg-white rounded border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            placeholder="John"
            required
          />
        </div>
        <div>
          <button className="bg-DarkPrimary text-DarkTextPrimary rounded px-4 py-2">
            Add Todo
          </button>
        </div>
      </div>
    </div>
  );
}

export default Form;
