import type { Hex } from "viem";

export enum SupportedChainId {
  ETH = 1,
  ARBITRUM = 42_161,
  POLYGON = 137,
  OPTIMISM = 10,
  AVALANCHE = 43_114,
  SOLANA = 103,
}

export const DEFAULT_MAX_FEE = 1000n;
export const DEFAULT_FINALITY_THRESHOLD = 2000;

export const CHAIN_TO_CHAIN_NAME: Record<number, string> = {
  [SupportedChainId.ETH]: "Ethereum",
  [SupportedChainId.ARBITRUM]: "Arbitrum",
  [SupportedChainId.POLYGON]: "Polygon",
  [SupportedChainId.OPTIMISM]: "Optimism",
  [SupportedChainId.AVALANCHE]: "Avalanche",
  [SupportedChainId.SOLANA]: "Solana",
};

export const CHAIN_IDS_TO_USDC_ADDRESSES: Record<number, Hex | string> = {
  [SupportedChainId.ETH]: "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48",
  [SupportedChainId.ARBITRUM]: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
  [SupportedChainId.POLYGON]: "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359",
  [SupportedChainId.OPTIMISM]: "0x0b2c639c533813f4aa9d7837caf62653d097ff85",
  [SupportedChainId.AVALANCHE]: "0xb97ef9ef8734c71904d8002f8b6bc66dd9c48a6e",
  [SupportedChainId.SOLANA]: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
};

// https://developers.circle.com/cctp/evm-smart-contracts#tokenmessengerv2-mainnet
export const CHAIN_IDS_TO_TOKEN_MESSENGER: Record<number, Hex | string> = {
  [SupportedChainId.ETH]: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
  [SupportedChainId.ARBITRUM]: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
  [SupportedChainId.POLYGON]: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
  [SupportedChainId.OPTIMISM]: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
  [SupportedChainId.AVALANCHE]: "0x28b5a0e9C621a5BadaA536219b3a228C8168cf5d",
  [SupportedChainId.SOLANA]: "CCTPV2vPZJS2u2BBsUoscuikbYjnpFmbFsvVuJdgUMQe",
};

export const CHAIN_IDS_TO_MESSAGE_TRANSMITTER: Record<number, Hex | string> = {
  [SupportedChainId.ETH]: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  [SupportedChainId.ARBITRUM]: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  [SupportedChainId.POLYGON]: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  [SupportedChainId.OPTIMISM]: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  [SupportedChainId.AVALANCHE]: "0x81D40F21F12A8F0E3252Bccb954D722d4c464B64",
  [SupportedChainId.SOLANA]: "CCTPV2Sm4AdWt5296sk4P66VBZ7bEhcARwFaaS9YPbeC",
};

export const DESTINATION_DOMAINS: Record<number, number> = {
  [SupportedChainId.ETH]: 0,
  [SupportedChainId.ARBITRUM]: 3,
  [SupportedChainId.POLYGON]: 7,
  [SupportedChainId.OPTIMISM]: 2,
  [SupportedChainId.AVALANCHE]: 1,
  [SupportedChainId.SOLANA]: 5,
};

export const SUPPORTED_CHAINS = [
  SupportedChainId.ETH,
  SupportedChainId.ARBITRUM,
  SupportedChainId.POLYGON,
  SupportedChainId.OPTIMISM,
  SupportedChainId.AVALANCHE,
  // SupportedChainId.SOLANA,
];

// Solana RPC endpoint
export const SOLANA_RPC_ENDPOINT = "https://rpc.ankr.com/solana";

// IRIS API URL for CCTP attestations (mainnet)
export const IRIS_API_URL =
  process.env.IRIS_API_URL ?? "https://iris-api.circle.com";
