import { useState } from "react";
import WalletConnection from "@/components/WalletConnection";
import GameArena from "@/components/GameArena";
import ScoreDisplay from "@/components/ScoreDisplay";
import TimerBar from "@/components/TimerBar";
import LeaderboardCard from "@/components/LeaderboardCard";
import ChatFeed from "@/components/ChatFeed";
import HintPanel from "@/components/HintPanel";
import FreePlayCounter from "@/components/FreePlayCounter";
import CommandHelp from "@/components/CommandHelp";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

// todo: remove mock functionality - sample countries for demo
const countries = [
  { name: "Japan", flag: "https://flagcdn.com/w320/jp.png" },
  { name: "Brazil", flag: "https://flagcdn.com/w320/br.png" },
  { name: "Canada", flag: "https://flagcdn.com/w320/ca.png" },
  { name: "France", flag: "https://flagcdn.com/w320/fr.png" },
  { name: "Germany", flag: "https://flagcdn.com/w320/de.png" },
];

export default function Game() {
  const [currentCountry] = useState(countries[0]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [freePlays, setFreePlays] = useState(3);
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  const handleAnswerSubmit = (answer: string) => {
    // todo: remove mock functionality
    if (answer.toLowerCase() === currentCountry.name.toLowerCase()) {
      setScore(score + 100);
      setStreak(streak + 1);
      console.log("Correct answer! Score increased");
    } else {
      setStreak(0);
      console.log("Wrong answer! Streak reset");
    }
    
    if (freePlays > 0) {
      setFreePlays(freePlays - 1);
    }
  };

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
    console.log(`Background music ${!isMusicPlaying ? "enabled" : "muted"}`);
  };

  return (
    <div className="min-h-screen bg-background dark">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
                Flag Guesser
              </h1>
              <FreePlayCounter remaining={freePlays} />
            </div>
            
            <div className="flex items-center gap-3">
              <ScoreDisplay score={score} streak={streak} />
              <Button 
                variant="ghost" 
                size="icon"
                onClick={toggleMusic}
                data-testid="button-toggle-music"
              >
                {isMusicPlaying ? (
                  <Volume2 className="h-5 w-5" />
                ) : (
                  <VolumeX className="h-5 w-5" />
                )}
              </Button>
              <CommandHelp />
              <WalletConnection 
                onConnect={() => setIsWalletConnected(true)}
                onDisconnect={() => setIsWalletConnected(false)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Game Area */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr,400px] gap-6">
          {/* Left Column - Game */}
          <div className="space-y-6">
            <TimerBar duration={30} onTimeUp={() => console.log("Time's up!")} />
            <GameArena 
              flagUrl={currentCountry.flag}
              countryName={currentCountry.name}
              onSubmitAnswer={handleAnswerSubmit}
            />
            <HintPanel />
          </div>

          {/* Right Column - Leaderboard & Chat */}
          <div className="space-y-6">
            <LeaderboardCard />
            <div className="h-96">
              <ChatFeed />
            </div>
          </div>
        </div>
      </main>

      {/* Payment Modal - todo: implement real payment flow */}
      {!isWalletConnected && freePlays === 0 && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 max-w-md mx-4">
            <h3 className="text-xl font-display font-bold mb-2">Connect Wallet to Continue</h3>
            <p className="text-muted-foreground mb-4">
              You've used all your free plays. Connect your Solana wallet to keep playing!
            </p>
            <p className="text-sm mb-4">
              <span className="font-bold">0.1 SOL</span> per game (~$0.10 USD)
            </p>
            <WalletConnection onConnect={() => setIsWalletConnected(true)} />
          </div>
        </div>
      )}
    </div>
  );
}
