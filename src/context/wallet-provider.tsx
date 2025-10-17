"use client";

import {
  RainbowKitProvider,
  getDefaultConfig,
  useConnectModal
} from "@rainbow-me/rainbowkit";
import {
  mainnet,
  polygon,
  arbitrum,
  bsc,
  base,
  avalanche,
  optimism,
  gnosis
} from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  WagmiProvider,
  useAccount,
  useDisconnect,
  usePublicClient,
  useWalletClient,
  cookieToInitialState
} from "wagmi";
import { useEffect, useState } from "react";

const config = getDefaultConfig({
  appName: "StableFlow.ai",
  projectId: "0b2256ac0fc401ed0e62c10d7e75f556",
  chains: [mainnet, polygon, arbitrum, bsc, base, avalanche, optimism, gnosis]
});

const queryClient = new QueryClient();

const WalletProvider = ({ children }: { children: React.ReactNode }) => {
  const initialState = cookieToInitialState(config);

  return (
    <WagmiProvider config={config} initialState={initialState}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider modalSize="compact" locale="en-US">
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};

export default WalletProvider;
