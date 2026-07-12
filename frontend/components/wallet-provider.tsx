"use client"

import React, { createContext, useContext, useState, useEffect } from 'react';

type WalletContextType = {
  isConnected: boolean;
  userAddress: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [userAddress, setUserAddress] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('walletConnected');
    if (savedState === 'true') {
      setIsConnected(true);
      setUserAddress('User1'); // Mock ID
    }
  }, []);

  const connect = async () => {
    // Simulate connection delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsConnected(true);
    setUserAddress('User1'); // Mock ID
    localStorage.setItem('walletConnected', 'true');
  };

  const disconnect = () => {
    setIsConnected(false);
    setUserAddress(null);
    localStorage.removeItem('walletConnected');
  };

  return (
    <WalletContext.Provider value={{ isConnected, userAddress, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};
