import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatMessage {
  id: string;
  username: string;
  message: string;
  isCorrect?: boolean;
  isWrong?: boolean;
  timestamp: Date;
}

interface ChatFeedProps {
  messages?: ChatMessage[];
}

const defaultMessages: ChatMessage[] = [
  { id: "1", username: "CryptoKing", message: "France", isCorrect: true, timestamp: new Date() },
  { id: "2", username: "FlagMaster", message: "Germany", isWrong: true, timestamp: new Date() },
  { id: "3", username: "GeoBuff", message: "/help", timestamp: new Date() },
];

export default function ChatFeed({ messages = defaultMessages }: ChatFeedProps) {
  const [newMessage, setNewMessage] = useState("");
  const [chatMessages, setChatMessages] = useState(messages);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      const message: ChatMessage = {
        id: Date.now().toString(),
        username: "You",
        message: newMessage,
        timestamp: new Date(),
      };
      setChatMessages([...chatMessages, message]);
      setNewMessage("");
      console.log(`Sent message: ${newMessage}`);
    }
  };

  return (
    <Card className="flex flex-col h-full" data-testid="card-chat-feed">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-lg font-display">Game Chat</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-3 p-4 pt-0">
        <ScrollArea className="flex-1 pr-4" data-testid="scroll-chat-messages">
          <div className="space-y-2">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`p-2 rounded-md text-sm ${
                  msg.isCorrect
                    ? "bg-chart-3/10 border border-chart-3/30"
                    : msg.isWrong
                    ? "bg-destructive/10 border border-destructive/30 line-through opacity-60"
                    : "bg-muted/50"
                }`}
                data-testid={`chat-message-${msg.id}`}
              >
                <div className="font-medium text-xs text-muted-foreground mb-0.5">
                  {msg.username}
                </div>
                <div>{msg.message}</div>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            type="text"
            placeholder="Type answer or /help..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="text-sm"
            data-testid="input-chat-message"
          />
          <Button 
            type="submit" 
            size="icon" 
            variant="ghost"
            disabled={!newMessage.trim()}
            data-testid="button-send-chat"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
