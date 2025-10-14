import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";

interface ScoreDisplayProps {
  score?: number;
  streak?: number;
}

export default function ScoreDisplay({ score = 0, streak = 0 }: ScoreDisplayProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2" data-testid="container-score">
        <Trophy className="h-5 w-5 text-chart-4" />
        <div>
          <div className="text-xs text-muted-foreground">Score</div>
          <div className="text-2xl font-display font-bold" data-testid="text-score-value">
            {score}
          </div>
        </div>
      </div>
      
      {streak > 0 && (
        <Badge variant="outline" className="gap-1" data-testid="badge-streak">
          <span className="text-chart-3">🔥</span>
          <span className="font-bold">{streak}</span>
          <span className="text-xs">streak</span>
        </Badge>
      )}
    </div>
  );
}
