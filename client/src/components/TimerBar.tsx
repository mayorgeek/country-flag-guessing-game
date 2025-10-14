import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

interface TimerBarProps {
  duration?: number;
  onTimeUp?: () => void;
}

export default function TimerBar({ duration = 30, onTimeUp }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const progress = (timeLeft / duration) * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [duration, onTimeUp]);

  const getColor = () => {
    if (progress > 50) return "[&>div]:bg-chart-3";
    if (progress > 25) return "[&>div]:bg-chart-4";
    return "[&>div]:bg-destructive";
  };

  return (
    <div className="space-y-2" data-testid="container-timer">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">Time Remaining</span>
        <span className="text-sm font-mono font-bold" data-testid="text-time-left">
          {timeLeft}s
        </span>
      </div>
      <Progress 
        value={progress} 
        className={`h-2 ${getColor()}`}
        data-testid="progress-timer"
      />
    </div>
  );
}
