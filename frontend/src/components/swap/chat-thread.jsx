import { Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getUserById } from "@/mocks/users";
function ChatThread({ swap, currentUserId }) {
  const [messages, setMessages] = useState(swap.messages);
  const [input, setInput] = useState("");
  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: `m-${Date.now()}`,
      senderId: currentUserId,
      text: input.trim(),
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };
  return <div className="flex h-full flex-col rounded-2xl border border-border bg-card shadow-card">
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((msg) => {
    const isMe = msg.senderId === currentUserId;
    const sender = getUserById(msg.senderId);
    return <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
              <div
      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${isMe ? "rounded-br-none bg-primary text-primary-foreground" : "rounded-bl-none bg-muted text-foreground"}`}
    >
                <p>{msg.text}</p>
                <p className={`mt-1 text-[10px] ${isMe ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {sender?.name} · {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>;
  })}
      </div>
      <div className="flex items-center gap-2 border-t border-border p-3">
        <Input
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSend()}
    placeholder="Type a message..."
    className="rounded-full border-border bg-background"
  />
        <Button size="icon" className="rounded-full" onClick={handleSend}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>;
}
export {
  ChatThread
};
