"use client"
import { useState } from "react";
import TodoInput from "./input";
import Todos from "./todos";

export default function Home() {
  const [todos, setTodos] = useState([] as string[])

  function addTodo(todo: string) {
    setTodos([...todos, todo])
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex-none">
          <h1 className="text-2xl font-bold">Todo</h1>
        </div>
        <div className="grow">
          <div id="todo-holder">
            <Todos todos={todos}></Todos>
          </div>
          <TodoInput addTodo={addTodo}></TodoInput>
        </div>
      </main>
    </div>
  );
}
