import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  username: string;
  walletAddress: string;
  score: number;
  isCurrentUser?: boolean;
}

interface LeaderboardCardProps {
  entries?: LeaderboardEntry[];
}

const defaultEntries: LeaderboardEntry[] = [
  { rank: 1, username: "CryptoKing", walletAddress: "7xKX...9Qwz", score: 1250 },
  { rank: 2, username: "FlagMaster", walletAddress: "3mPq...4Lxr", score: 1100 },
  { rank: 3, username: "SolanaQueen", walletAddress: "9vBt...2Wnk", score: 950 },
  { rank: 4, username: "GeoBuff", walletAddress: "5nRx...8Pls", score: 850, isCurrentUser: true },
  { rank: 5, username: "WorldTraveler", walletAddress: "2kLm...6Hrz", score: 720 },
];

export default function LeaderboardCard({ entries = defaultEntries }: LeaderboardCardProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-4 w-4 text-chart-4" />;
    if (rank === 2) return <Medal className="h-4 w-4 text-muted-foreground" />;
    if (rank === 3) return <Award className="h-4 w-4 text-amber-600" />;
    return <span className="text-sm font-bold text-muted-foreground">{rank}</span>;
  };

  return (
    <Card data-testid="card-leaderboard">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-3">
        <CardTitle className="text-lg font-display">Leaderboard</CardTitle>
        <Badge variant="outline" className="text-xs">Top 10</Badge>
      </CardHeader>
      <CardContent className="space-y-2">
        {entries.map((entry) => (
          <div
            key={entry.rank}
            className={`flex items-center justify-between gap-3 p-2.5 rounded-md transition-colors ${
              entry.isCurrentUser 
                ? "bg-primary/10 border border-primary/20" 
                : "hover-elevate"
            }`}
            data-testid={`leaderboard-entry-${entry.rank}`}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="flex-shrink-0 w-6 flex items-center justify-center">
                {getRankIcon(entry.rank)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate" data-testid={`text-username-${entry.rank}`}>
                  {entry.username}
                </div>
                <div className="text-xs text-muted-foreground font-mono truncate" data-testid={`text-wallet-${entry.rank}`}>
                  {entry.walletAddress}
                </div>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="font-display font-bold" data-testid={`text-score-${entry.rank}`}>
                {entry.score}
              </div>
              <div className="text-xs text-muted-foreground">pts</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
