import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Lock } from "lucide-react";

interface HintPanelProps {
  hints?: string[];
  costPerHint?: number;
}

export default function HintPanel({ 
  hints = ["Capital: Tokyo", "Region: East Asia", "Starts with: Jap"],
  costPerHint = 0.1 
}: HintPanelProps) {
  const [revealedHints, setRevealedHints] = useState<number[]>([]);

  const revealHint = (index: number) => {
    if (!revealedHints.includes(index)) {
      setRevealedHints([...revealedHints, index]);
      console.log(`Revealed hint ${index + 1}, cost: ${costPerHint} SOL`);
    }
  };

  return (
    <Card className="border-chart-4/30" data-testid="card-hint-panel">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="h-4 w-4 text-chart-4" />
          <span className="font-medium text-sm">Hints Available</span>
        </div>
        
        <div className="space-y-2">
          {hints.map((hint, index) => (
            <div key={index} className="flex items-center gap-2">
              {revealedHints.includes(index) ? (
                <div 
                  className="flex-1 p-2 bg-chart-4/10 rounded-md text-sm border border-chart-4/20"
                  data-testid={`text-hint-${index}`}
                >
                  {hint}
                </div>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => revealHint(index)}
                    className="flex-1 gap-2 justify-start"
                    data-testid={`button-reveal-hint-${index}`}
                  >
                    <Lock className="h-3 w-3" />
                    <span>Hint {index + 1}</span>
                  </Button>
                  <Badge variant="outline" className="gap-1 text-xs font-mono">
                    {costPerHint} SOL
                  </Badge>
                </>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
