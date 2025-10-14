import { Badge } from "@/components/ui/badge";
import { Ticket } from "lucide-react";

interface FreePlayCounterProps {
  remaining?: number;
}

export default function FreePlayCounter({ remaining = 3 }: FreePlayCounterProps) {
  if (remaining <= 0) return null;

  return (
    <Badge 
      variant="outline" 
      className="gap-2 px-3 py-1.5"
      data-testid="badge-free-plays"
    >
      <Ticket className="h-3.5 w-3.5" />
      <span className="font-medium">{remaining} Free Plays Remaining</span>
    </Badge>
  );
}
