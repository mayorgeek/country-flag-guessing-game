import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wallet, LogOut } from "lucide-react";

interface WalletConnectionProps {
  onConnect?: () => void;
  onDisconnect?: () => void;
}

// ✅ Declare Ethereum provider type
interface EthereumProvider {
  isMetaMask?: boolean;
  request?: (args: { method: string; params?: any[] }) => Promise<any>;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

export default function WalletConnection({
  onConnect,
  onDisconnect,
}: WalletConnectionProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [tokenBalance, setTokenBalance] = useState<number>(0);

  const handleConnect = async () => {
    if (window.ethereum) {
      try {
        // Request wallet connection
        const accounts = await window.ethereum.request?.({
          method: "eth_requestAccounts",
        });

        if (accounts && accounts.length > 0) {
          setWalletAddress(accounts[0]);
          setIsConnected(true);
          onConnect?.();
          console.log("Wallet connected:", accounts[0]);
          // Optionally fetch balance or token data here if needed
        }
      } catch (error) {
        console.error("Error connecting wallet:", error);
        alert("Failed to connect wallet. Please try again.");
      }
    } else {
      alert("MetaMask not found. Please install MetaMask.");
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setWalletAddress("");
    setTokenBalance(0);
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
    <div
      className="flex items-center gap-3"
      data-testid="wallet-connection-panel"
    >
      <Badge
        variant="outline"
        className="gap-2 px-3 py-1.5 text-sm font-mono"
        data-testid="text-wallet-address"
      >
        {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
      </Badge>
      <Badge
        className="gap-1.5 px-3 py-1.5"
        data-testid="text-token-balance"
      >
        <span className="font-bold">{tokenBalance.toFixed(2)}</span>
        <span className="text-xs opacity-80">ETH</span>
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
