import React from 'react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function WalletConnectButton() {
  return (
    <div className="flex items-center space-x-4">
      {/* Solana Wallet Connect */}
      <WalletMultiButton className="!bg-primary hover:!bg-primary/90 !rounded-lg !font-medium !text-sm !px-4 !py-2" />
      
      {/* Ethereum Wallet Connect for payments */}
      <ConnectButton />
    </div>
  );
}