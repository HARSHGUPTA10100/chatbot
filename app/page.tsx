"use client";
import { useChat } from "ai/react";
import {
  Bot,
  Loader,
  Loader2,
  MoreHorizontal,
  Plus,
  Send,
  User2,
  X,
} from "lucide-react";
import Image from "next/image";
import Markdown from "./component/markdown";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import SelectedImages from "./component/selectedImages";
import Messages from "./component/messages";
import InputForm from "./component/inputForm";
import RecentChats from "./component/RecentChats";
import { addRecentChat, ChatPair, loadRecentChats } from "./lib/recentStorage";
import { encode } from "gpt-tokenizer";

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, stop, setMessages } =
    useChat({
      api: "api/genai",
    });

  const [totalTokens, setTotalTokens] = useState<number>(0);

  // Persist last user+assistant pair when assistant message arrives
  const lastTwo = useMemo(() => messages.slice(-2), [messages]);
  useEffect(() => {
    if (lastTwo.length === 2 && lastTwo[0].role === "user" && lastTwo[1].role === "assistant") {
      addRecentChat({ prompt: lastTwo[0].content, response: lastTwo[1].content });
      const userTok = encode(lastTwo[0].content).length;
      const aiTok = encode(lastTwo[1].content).length;
      setTotalTokens(userTok + aiTok);
    }
  }, [lastTwo]);

  const onSelectRecent = (pair: ChatPair) => {
    // Replace chat with selected pair
    if (typeof setMessages === "function") {
      setMessages([
        { id: "u1", role: "user", content: pair.prompt },
        { id: "a1", role: "assistant", content: pair.response },
      ] as any);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col md:flex-row items-start md:items-stretch p-4 md:p-12 text-lg gap-4">
      <div className="md:sticky md:top-4 md:self-start w-full md:w-64">
        <RecentChats onSelect={onSelectRecent} />
      </div>
      <div className="flex-1 flex flex-col items-center">
        <InputForm
          input={input}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          isLoading={isLoading}
          stop={stop}
        />
        <div className="mt-2 w-full max-w-3xl text-sm text-stone-800 bg-stone-100 border rounded-md px-3 py-2">
          🧠 Tokens used: <span className="font-semibold">{totalTokens}</span>
        </div>
        <Messages messages={messages} isLoading={isLoading} />
      </div>
    </main>
  );
}
