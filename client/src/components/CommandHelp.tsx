import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HelpCircle } from "lucide-react";

const commands = [
  { command: "/help", description: "Show this help menu" },
  { command: "/rules", description: "Display game rules" },
  { command: "/leaderboard", description: "Show top 10 players" },
  { command: "/balance", description: "Check your SOL balance" },
];

export default function CommandHelp() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" data-testid="button-help">
          <HelpCircle className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent data-testid="dialog-command-help">
        <DialogHeader>
          <DialogTitle className="font-display">Game Commands</DialogTitle>
          <DialogDescription>
            Use these commands in the chat to interact with the game
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3 mt-4">
          {commands.map((cmd) => (
            <div key={cmd.command} className="flex items-start gap-3">
              <Badge variant="outline" className="font-mono text-xs">
                {cmd.command}
              </Badge>
              <p className="text-sm text-muted-foreground flex-1">
                {cmd.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-muted/50 rounded-lg space-y-2">
          <h4 className="font-medium text-sm">Game Rules</h4>
          <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
            <li>Guess the country name from the flag</li>
            <li>First 3 plays are FREE</li>
            <li>After that: 0.1 SOL per play</li>
            <li>Hints cost 0.1 SOL each</li>
            <li>Earn points for correct answers</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  );
}
