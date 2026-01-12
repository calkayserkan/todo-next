import React from "react";

function Input() {
  return (
    <div className="flex flex-row justify-center items-end gap-5 pt-7.5 py-2.5 w-full">
      <div className="w-3/5 1">
        <label
          htmlFor="first_name"
          className="block mb-2.5 text-sm font-medium text-heading text-light-text"
        >
          Write Todo
        </label>
        <input
          type="text"
          id="todo"
          className="bg-dark-bg rounded border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body text-dark-text"
          placeholder="Write your todo here"
          required
        />
      </div>
      <div>
        <button
          type="submit"
          className="bg-dark-bg text-dark-text rounded px-4 py-2 shadow-xl cursor-pointer hover:bg-dark-primary hover:text-dark-bg transition-colors duration-200"
        >
          Add Todo
        </button>
      </div>
    </div>
  );
}

export default Input;
