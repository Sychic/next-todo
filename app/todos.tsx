"use client"

export default function Todos({ todos }: { todos: string[] }) {
    return (
        <ul id="todos">
            {todos.map((todo: string, index: number) => (
                <li key={index.toString()}>{todo}</li>
            ))}
        </ul>
    )
}