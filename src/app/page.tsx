"use client";

import { useState } from "react";
import CuriosityGraph from "@/components/CuriosityGraph";
import RabbitHoleLayout from "@/components/RabbitHoleLayout";

interface ChainEntry {
  text: string;
  editing: boolean;
}

export default function RabbitHolePage() {
  const [entry, setEntry] = useState("");
  const [chain, setChain] = useState<ChainEntry[]>([]);

  const handleAdd = () => {
    if (!entry.trim()) return;
    setChain([...chain, { text: entry, editing: false }]);
    setEntry("");
  };

  const handleDelete = (index: number) => {
    setChain(chain.filter((_, i) => i !== index));
  };

  const handleEditToggle = (index: number) => {
    setChain(
      chain.map((item, i) =>
        i === index ? { ...item, editing: !item.editing } : item
      )
    );
  };

  const handleTextChange = (index: number, newText: string) => {
    setChain(
      chain.map((item, i) =>
        i === index ? { ...item, text: newText } : item
      )
    );
  };

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-4xl font-bold text-center">🐇 Rabbit Hole Tracker</h1>

      {/* Entry Input */}
      <div className="flex gap-3 items-center">
        <input
          type="text"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="e.g. Watched frog video → learned about rainforests"
          className="flex-1 px-4 py-2 border rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-neutral-800 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition"
        >
          Add
        </button>
      </div>

      {/* Chain List */}
      {chain.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Your Deep Dive 🌀</h2>
          <ul className="space-y-3 border-l-2 border-dashed border-gray-400 dark:border-gray-600 pl-6">
            {chain.map((item, idx) => (
              <li key={idx} className="relative">
                <span className="absolute -left-3 top-2 w-2 h-2 bg-blue-600 rounded-full" />
                {item.editing ? (
                  <input
                    value={item.text}
                    onChange={(e) => handleTextChange(idx, e.target.value)}
                    onBlur={() => handleEditToggle(idx)}
                    className="text-sm px-3 py-1 border rounded-lg w-full dark:bg-neutral-800 dark:text-white border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    autoFocus
                  />
                ) : (
                  <div className="flex justify-between items-center text-sm dark:text-gray-100">
                    <span>{item.text}</span>
                    <div className="space-x-2">
                      <button
                        onClick={() => handleEditToggle(idx)}
                        className="text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(idx)}
                        className="text-xs px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Curiosity Graph */}
      <div className="pt-10">
        <CuriosityGraph chain={chain} />
      </div>
    </main>
  );
}
