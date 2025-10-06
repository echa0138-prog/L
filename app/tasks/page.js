"use client";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { useState } from "react";

export default function TasksPage() {
  const [items, setItems] = useState([
    { id: 1, text: "Finish animations", done: false },
    { id: 2, text: "Polish responsive", done: false },
  ]);
  const [text, setText] = useState("");

  const add = () => {
    if (!text.trim()) return;
    setItems((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggle = (id) =>
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, done: !it.done } : it)));

  const remove = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <>
      <Nav />
      <main className="container py-12 space-y-8">
        <Reveal><h1 className="text-2xl md:text-3xl font-semibold">Tasks</h1></Reveal>

        <Reveal delay={0.05}>
          <div className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Add a task…"
              className="w-full md:w-1/2 rounded-xl border px-4 py-2"
            />
            <button
              onClick={add}
              className="rounded-xl border px-4 py-2 text-sm font-medium transition hover:translate-y-[-1px] hover:shadow"
            >
              Add
            </button>
          </div>
        </Reveal>

        <ul className="space-y-2">
          {items.map((it, i) => (
            <li key={it.id} className="animate-fadeInUp">
              <label className="flex items-center gap-3 rounded-xl border p-3">
                <input
                  type="checkbox"
                  checked={it.done}
                  onChange={() => toggle(it.id)}
                  className="size-4"
                />
                <span className={it.done ? "line-through text-gray-400" : ""}>
                  {i + 1}. {it.text}
                </span>
                <button
                  onClick={() => remove(it.id)}
                  className="ml-auto text-xs underline opacity-70 hover:opacity-100"
                >
                  Remove
                </button>
              </label>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
