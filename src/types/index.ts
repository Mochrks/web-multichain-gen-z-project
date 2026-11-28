export interface NavLink {
  id: string;
  title: string;
}

export interface SocialLink {
  id: string;
  name: string;
  icon: string;
  link: string;
}

export interface ShowcaseSlide {
  id: string;
  badge: string;
  title: string;
  metric: string;
  metricLabel: string;
  chain: string;
  description: string;
}

export type PillarId = "security" | "applications" | "infrastructure";

export interface PillarStat {
  label: string;
  value: string;
}

export interface PillarItem {
  id: PillarId;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  summary: string;
  highlights: string[];
  stats: PillarStat[];
}

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  widthClass: string;
}

export interface FooterLinkItem {
  label: string;
  href?: string;
  topic?: string;
  summary?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export type ChainNetwork = "Ethereum" | "Polygon" | "Arbitrum" | "Solana";

export type WalletProvider = "MetaMask" | "Phantom" | "WalletConnect" | "Coinbase Wallet";

export interface NetworkMeta {
  name: ChainNetwork;
  chainId: string;
  avgLatency: string;
  gasEstimate: string;
  accentColor: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  network: ChainNetwork;
  provider: WalletProvider | null;
}

export type ModalType =
  "get-started" | "wallet" | "details" | "download" | "pillar" | "info" | null;

export interface ModalPayload {
  title?: string;
  topic?: string;
  summary?: string;
  platform?: "ios" | "android" | "all";
  pillarId?: PillarId;
}

export type ToastType = "success" | "info" | "warning";

export interface ToastState {
  visible: boolean;
  message: string;
  type: ToastType;
}
