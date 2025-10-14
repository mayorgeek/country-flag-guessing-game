import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

interface GameArenaProps {
  flagUrl?: string;
  countryName?: string;
  onSubmitAnswer?: (answer: string) => void;
}

export default function GameArena({ 
  flagUrl = "https://flagcdn.com/w320/us.png", 
  countryName = "United States",
  onSubmitAnswer 
}: GameArenaProps) {
  const [answer, setAnswer] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim()) {
      console.log(`Submitted answer: ${answer}`);
      onSubmitAnswer?.(answer);
      
      // Check answer (todo: move to backend)
      if (answer.toLowerCase() === countryName.toLowerCase()) {
        console.log("Correct!");
      } else {
        console.log("Wrong!");
      }
      setAnswer("");
    }
  };

  return (
    <Card className="p-8" data-testid="card-game-arena">
      <div className="space-y-6">
        {/* Flag Display */}
        <div 
          className="relative min-h-64 flex items-center justify-center bg-muted/30 rounded-lg overflow-hidden"
          style={{
            boxShadow: "0 0 40px -10px hsl(var(--primary) / 0.3)"
          }}
          data-testid="container-flag-display"
        >
          <img 
            src={flagUrl} 
            alt="Country flag"
            className="max-h-56 w-auto object-contain"
            data-testid="img-flag"
          />
        </div>

        {/* Answer Input */}
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Input
            type="text"
            placeholder="Type the country name..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="text-lg"
            autoFocus
            data-testid="input-country-answer"
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={!answer.trim()}
            data-testid="button-submit-answer"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </Card>
  );
}
