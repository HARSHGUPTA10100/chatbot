"use client";
import React, { useEffect, useState } from "react";
import { ChatPair, loadRecentChats, clearRecentChats } from "../lib/recentStorage";

type Props = {
  onSelect: (pair: ChatPair) => void;
};

const RecentChats = ({ onSelect }: Props) => {
  const [items, setItems] = useState<ChatPair[]>([]);

  useEffect(() => {
    setItems(loadRecentChats());
    const handler = () => setItems(loadRecentChats());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const handleClear = () => {
    clearRecentChats();
    setItems([]);
  };

  return (
    <aside className="w-full md:w-64 border-r pr-3 md:pr-4 md:h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-[#0842A0]">Recent Chats</h2>
        <button onClick={handleClear} className="text-xs border px-2 py-1 rounded hover:bg-stone-50">Clear</button>
      </div>
      <div className="flex md:block gap-3 overflow-x-auto md:overflow-visible">
        {items.length === 0 ? (
          <div className="text-sm text-stone-500">No history</div>
        ) : (
          items.map((it, idx) => (
            <button
              key={idx}
              onClick={() => onSelect(it)}
              className="block text-left w-full border rounded p-2 mb-2 hover:bg-stone-50 whitespace-nowrap md:whitespace-normal"
              title={it.prompt}
            >
              <div className="text-sm font-medium truncate">{it.prompt}</div>
              <div className="text-xs text-stone-600 truncate">{it.response}</div>
            </button>
          ))
        )}
      </div>
    </aside>
  );
};

export default RecentChats;


