import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, LogOut } from "lucide-react";

interface WalletConnectionProps {
  onConnect?: () => void;
  onDisconnect?: () => void;
}

export default function WalletConnection({ onConnect, onDisconnect }: WalletConnectionProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress] = useState("7xKX...9Qwz");
  const [tokenBalance] = useState(12.5);

  const handleConnect = () => {
    setIsConnected(true);
    onConnect?.();
    console.log("Wallet connected");
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    onDisconnect?.();
    console.log("Wallet disconnected");
  };

  if (!isConnected) {
    return (
      <Button 
        onClick={handleConnect}
        className="gap-2"
        data-testid="button-connect-wallet"
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-3" data-testid="wallet-connection-panel">
      <Badge variant="outline" className="gap-2 px-3 py-1.5 text-sm font-mono" data-testid="text-wallet-address">
        {walletAddress}
      </Badge>
      <Badge className="gap-1.5 px-3 py-1.5" data-testid="text-token-balance">
        <span className="font-bold">{tokenBalance.toFixed(2)}</span>
        <span className="text-xs opacity-80">SOL</span>
      </Badge>
      <Button 
        size="icon" 
        variant="ghost"
        onClick={handleDisconnect}
        data-testid="button-disconnect-wallet"
      >
        <LogOut className="h-4 w-4" />
      </Button>
    </div>
  );
}
