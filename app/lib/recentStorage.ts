export type ChatPair = { prompt: string; response: string };

const KEY = "recent_chats";

export function loadRecentChats(): ChatPair[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as ChatPair[];
  } catch {}
  return [];
}

export function saveRecentChats(chats: ChatPair[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(chats));
  } catch {}
}

export function addRecentChat(pair: ChatPair) {
  const current = loadRecentChats();
  current.unshift(pair);
  // cap to last 50 entries
  const capped = current.slice(0, 50);
  saveRecentChats(capped);
}

export function clearRecentChats() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(KEY);
  } catch {}
}


