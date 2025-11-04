"use client"

export default function TodoInput({ addTodo }: { addTodo: (todo: string) => void}) {
    return (
        <form className="flex flex-row p-1 gap-2" action={(input) => {addTodo(input.get("todo")! as string)}}>
            <input type="text" className="ring-2 rounded-lg p-0.5" name="todo"></input>
            <button className="rounded-lg bg-sky-500 p-0.5 hover:bg-sky-600">Submit</button>
        </form>
    )
}