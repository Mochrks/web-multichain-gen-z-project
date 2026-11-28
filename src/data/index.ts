import {
  ada,
  airbnb,
  applications,
  binance,
  coinbase,
  facebook,
  infras,
  instagram,
  linkedin,
  lite,
  ripple,
  Security,
  twitter,
} from "../assets";
import type {
  FooterColumn,
  NavLink,
  NetworkMeta,
  PartnerItem,
  PillarItem,
  ShowcaseSlide,
  SocialLink,
  WalletProvider,
} from "../types";

export const navLinks: NavLink[] = [
  {
    id: "index",
    title: "Index",
  },
  {
    id: "listed-project",
    title: "Listed Project",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "pricing",
    title: "Pricing",
  },
];

export const socialMedia: SocialLink[] = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/mochrks/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/mochrks/",
  },
  {
    id: "social-media-3",
    name: "Twitter / X",
    icon: twitter,
    link: "https://twitter.com/mochrks",
  },
  {
    id: "social-media-4",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/in/mochrks/",
  },
];

export const showcaseSlides: ShowcaseSlide[] = [
  {
    id: "slide-bridge",
    badge: "01 / Cross-Chain Mesh",
    title: "Unified Multi-Chain Settlement",
    metric: "420ms",
    metricLabel: "Avg. Finality",
    chain: "Ethereum • Polygon",
    description:
      "Move tokens and NFTs seamlessly between EVM and non-EVM chains with zero wrapped-asset friction.",
  },
  {
    id: "slide-vault",
    badge: "02 / Zero-Knowledge Security",
    title: "Non-Custodial Smart Vaults",
    metric: "99.99%",
    metricLabel: "Node Uptime",
    chain: "Arbitrum • Solana",
    description:
      "Cryptographic proofs and distributed validator consensus protect every transaction without intermediaries.",
  },
  {
    id: "slide-liquidity",
    badge: "03 / Gen Z Creator Liquidity",
    title: "Instant Decentralized Marketplace",
    metric: "$2.4B+",
    metricLabel: "Routed Volume",
    chain: "Multi-Chain Hub",
    description:
      "Discover, trade, and mint digital collectibles with transparent on-chain provenance and ultra-low gas.",
  },
];

export const pillars: PillarItem[] = [
  {
    id: "security",
    title: "Security",
    subtitle: "Audited Multi-Signature & ZK Consensus",
    image: Security,
    alt: "Security pillar — Decentralized cryptographic asset protection",
    summary:
      "Every cross-chain message is verified across independent validator quorums and backed by formal smart-contract audits so investors retain full self-custody.",
    highlights: [
      "Real-time anomaly detection and circuit breakers across connected bridges",
      "Hardware wallet & passkey signing support with zero seed-phrase exposure",
      "Open-source smart contracts audited by leading Web3 security researchers",
    ],
    stats: [
      { label: "Validator Nodes", value: "1,240+" },
      { label: "Security Score", value: "99.8%" },
      { label: "Audit Coverage", value: "100%" },
    ],
  },
  {
    id: "applications",
    title: "Applications",
    subtitle: "Composable dApps Built for Everyday Speed",
    image: applications,
    alt: "Applications pillar — Composable Web3 decentralized applications",
    summary:
      "Launch DeFi swaps, NFT storefronts, and DAO governance dashboards from a single SDK that automatically routes users through the cheapest, fastest network.",
    highlights: [
      "One-click cross-chain swaps with gas abstraction in any supported token",
      "Instant wallet onboarding designed for mobile-first Gen Z creators",
      "Real-time portfolio analytics spanning Ethereum, Polygon, Arbitrum, and Solana",
    ],
    stats: [
      { label: "Live dApps", value: "380+" },
      { label: "Daily Swaps", value: "1.9M" },
      { label: "Avg. Gas Saved", value: "68%" },
    ],
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    subtitle: "High-Throughput Decentralized Node Fabric",
    image: infras,
    alt: "Infrastructure pillar — Distributed multi-chain node infrastructure",
    summary:
      "Geo-distributed RPC clusters and modular rollup sequencers keep latency sub-second while preserving complete on-chain verifiability and censorship resistance.",
    highlights: [
      "Auto-scaling multi-region RPC endpoints with 99.99% SLA availability",
      "Native indexing APIs for instant wallet history and transparent block proofs",
      "Modular bridge relays ready for emerging L2 rollups and app-chains",
    ],
    stats: [
      { label: "Peak TPS", value: "45,000" },
      { label: "Global Regions", value: "28" },
      { label: "Block Finality", value: "< 0.5s" },
    ],
  },
];

export const partners: PartnerItem[] = [
  {
    id: "partner-airbnb",
    name: "Airbnb",
    logo: airbnb,
    widthClass: "sm:w-[168px] w-[108px]",
  },
  {
    id: "partner-binance",
    name: "Binance",
    logo: binance,
    widthClass: "sm:w-[168px] w-[108px]",
  },
  {
    id: "partner-ripple",
    name: "Ripple",
    logo: ripple,
    widthClass: "sm:w-[76px] w-[52px]",
  },
  {
    id: "partner-coinbase",
    name: "Coinbase",
    logo: coinbase,
    widthClass: "sm:w-[168px] w-[108px]",
  },
  {
    id: "partner-ada",
    name: "Cardano ADA",
    logo: ada,
    widthClass: "sm:w-[78px] w-[68px]",
  },
  {
    id: "partner-lite",
    name: "Litecoin",
    logo: lite,
    widthClass: "sm:w-[78px] w-[58px]",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Links",
    links: navLinks.map((link) => ({
      label: link.title,
      href: `#${link.id}`,
    })),
  },
  {
    title: "Community",
    links: [
      {
        label: "Ecosystem",
        topic: "Multi-Chain Ecosystem",
        summary:
          "Explore 380+ decentralized applications, creator marketplaces, and liquidity protocols unified under the Mochrks Multi-Chain Gen Z architecture.",
      },
      {
        label: "Partners",
        topic: "Strategic Network Partners",
        summary:
          "We collaborate with leading exchanges, validator collectives, and Web3 tooling teams to ensure deep liquidity and enterprise-grade security across chains.",
      },
      {
        label: "Blog",
        topic: "Engineering & Research Updates",
        summary:
          "Read protocol deep-dives on zero-knowledge bridge proofs, gasless onboarding patterns, and the next wave of decentralized creator economies.",
      },
      {
        label: "Documentation",
        topic: "Developer SDK & API Docs",
        summary:
          "Integrate multi-chain wallet connection, cross-chain asset routing, and real-time block telemetry into your dApp in under 10 minutes using our TypeScript SDK.",
      },
    ],
  },
  {
    title: "Legal",
    links: [
      {
        label: "Privacy Policy",
        topic: "Privacy & Zero-Knowledge Data Policy",
        summary:
          "Mochrks operates on a privacy-first, non-custodial architecture. We never store private keys, seed phrases, or personally identifiable wallet metadata on centralized servers.",
      },
      {
        label: "Terms of Service",
        topic: "Platform Terms of Service",
        summary:
          "By interacting with Mochrks smart contracts and client interfaces, users maintain full responsibility for their non-custodial wallets and on-chain transaction signatures.",
      },
      {
        label: "Cookie Policy",
        topic: "Minimal Essential Storage Policy",
        summary:
          "We use strictly essential client-side state only to remember your preferred network selection and interface accessibility preferences—zero third-party ad trackers.",
      },
    ],
  },
];

export const supportedNetworks: NetworkMeta[] = [
  {
    name: "Ethereum",
    chainId: "0x1",
    avgLatency: "12s",
    gasEstimate: "$1.40",
    accentColor: "#627EEA",
  },
  {
    name: "Polygon",
    chainId: "0x89",
    avgLatency: "2.1s",
    gasEstimate: "$0.01",
    accentColor: "#C75AF6",
  },
  {
    name: "Arbitrum",
    chainId: "0xa4b1",
    avgLatency: "0.3s",
    gasEstimate: "$0.04",
    accentColor: "#00F6FF",
  },
  {
    name: "Solana",
    chainId: "mainnet-beta",
    avgLatency: "0.4s",
    gasEstimate: "$0.0002",
    accentColor: "#14F195",
  },
];

export const walletProviders: WalletProvider[] = [
  "MetaMask",
  "Phantom",
  "WalletConnect",
  "Coinbase Wallet",
];
