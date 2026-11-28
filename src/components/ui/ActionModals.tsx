import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Lock,
  LogOut,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from "lucide-react";
import Modal from "./Modal";
import { pillars, supportedNetworks, walletProviders } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  connectWallet,
  disconnectWallet,
  submitEarlyAccess,
  switchNetwork,
} from "../../store/slices/sessionSlice";
import { closeModal, openModal, showToast } from "../../store/slices/uiSlice";
import type { ChainNetwork, WalletProvider } from "../../types";

const formatAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

const PROVIDER_META: Record<
  WalletProvider,
  { subtitle: string; badge?: string; gradient: string }
> = {
  MetaMask: {
    subtitle: "EVM & Layer-2 Networks",
    badge: "Popular",
    gradient: "from-amber-400/25 to-orange-500/25 text-amber-300 border-amber-400/35",
  },
  Phantom: {
    subtitle: "Solana & Multi-Chain",
    badge: "Fast",
    gradient: "from-violet-400/25 to-fuchsia-500/25 text-violet-300 border-violet-400/35",
  },
  WalletConnect: {
    subtitle: "Scan via Mobile Wallet",
    gradient: "from-sky-400/25 to-cyan-500/25 text-sky-300 border-sky-400/35",
  },
  "Coinbase Wallet": {
    subtitle: "Smart Keyless Vault",
    gradient: "from-blue-400/25 to-indigo-500/25 text-blue-300 border-blue-400/35",
  },
};

const ActionModals = () => {
  const dispatch = useAppDispatch();
  const { activeModal, modalPayload } = useAppSelector((state) => state.ui);
  const { wallet, earlyAccessEmail, earlyAccessName, earlyAccessChain } = useAppSelector(
    (state) => state.session
  );
  const selectedPillarId = useAppSelector((state) => state.showcase.selectedPillarId);

  // Early Access local form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [chain, setChain] = useState<ChainNetwork>("Ethereum");
  const [formError, setFormError] = useState("");

  // Download platform tab state (override resets on modal close)
  const [downloadTabOverride, setDownloadTabOverride] = useState<"ios" | "android" | null>(null);

  const activeDownloadTab: "ios" | "android" =
    downloadTabOverride ?? (modalPayload?.platform === "android" ? "android" : "ios");

  const handleClose = () => {
    setFormError("");
    setDownloadTabOverride(null);
    dispatch(closeModal());
  };

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      dispatch(showToast({ message: `${label} copied to clipboard.`, type: "success" }));
    } catch {
      dispatch(showToast({ message: `${label}: ${text}`, type: "info" }));
    }
  };

  const handleConnect = (provider: WalletProvider) => {
    dispatch(connectWallet({ provider }));
    dispatch(
      showToast({
        message: `Connected via ${provider}`,
        type: "success",
      })
    );
  };

  const handleSwitchNetwork = (network: ChainNetwork) => {
    dispatch(switchNetwork(network));
    dispatch(
      showToast({
        message: `Switched active network to ${network}`,
        type: "info",
      })
    );
  };

  const handleDisconnect = () => {
    dispatch(disconnectWallet());
    dispatch(showToast({ message: "Wallet disconnected.", type: "info" }));
  };

  const handleEarlyAccessSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (trimmedName.length < 2) {
      setFormError("Please enter your name (at least 2 characters).");
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError("");
    dispatch(
      submitEarlyAccess({
        name: trimmedName,
        email: trimmedEmail,
        chain,
      })
    );
    dispatch(
      showToast({
        message: `Welcome aboard, ${trimmedName}! Early access confirmed for ${chain}.`,
        type: "success",
      })
    );
    setName("");
    setEmail("");
  };

  // Resolve modal metadata
  const pillar = pillars.find((item) => item.id === (modalPayload?.pillarId ?? selectedPillarId));

  let title = "";
  let subtitle = "";

  switch (activeModal) {
    case "wallet":
      title = wallet.isConnected ? "Multi-Chain Wallet" : "Connect Your Wallet";
      subtitle = wallet.isConnected
        ? `Connected via ${wallet.provider ?? "Web3"}`
        : "Select a non-custodial provider to interact across chains.";
      break;
    case "get-started":
      title = "Join Multi-Chain Gen Z";
      subtitle = "Reserve priority access to zero-fee cross-chain routing.";
      break;
    case "details":
      title = "Multi-Chain Transparency & Architecture";
      subtitle = "Verifiable on-chain settlement without centralized bottlenecks.";
      break;
    case "download":
      title = "Download Mochrks Mobile Wallet";
      subtitle = "Self-custody multi-chain trading right in your pocket.";
      break;
    case "pillar":
      title = pillar?.title ?? "Platform Pillar";
      subtitle = pillar?.subtitle ?? "Decentralized Web3 Infrastructure";
      break;
    case "info":
      title = modalPayload?.title ?? "Mochrks Platform";
      subtitle = modalPayload?.topic ?? "Platform Information";
      break;
    default:
      break;
  }

  return (
    <Modal isOpen={activeModal !== null} onClose={handleClose} title={title} subtitle={subtitle}>
      {/* WALLET MODAL */}
      {activeModal === "wallet" && (
        <div className="space-y-6">
          {!wallet.isConnected ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {walletProviders.map((provider) => {
                  const meta = PROVIDER_META[provider];
                  return (
                    <button
                      key={provider}
                      type="button"
                      onClick={() => handleConnect(provider)}
                      className="group relative flex items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.04] hover:bg-gradient-to-br hover:from-secondary/15 hover:to-p1nk/15 border border-white/12 hover:border-secondary/60 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,246,255,0.14)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`w-11 h-11 rounded-xl bg-gradient-to-br border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${meta.gradient}`}
                        >
                          <Wallet className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-poppins font-semibold text-[15px] text-white truncate">
                              {provider}
                            </span>
                            {meta.badge && (
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-secondary/15 text-secondary border border-secondary/30 shrink-0">
                                {meta.badge}
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-dimWhite truncate mt-0.5">
                            {meta.subtitle}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        className="w-4 h-4 text-dimWhite group-hover:text-secondary group-hover:translate-x-1 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[12px] text-dimWhite">
                <span className="inline-flex items-center gap-2 text-white/90 font-medium">
                  <Lock className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                  Non-custodial connection — we never access your private keys.
                </span>
                <span className="text-secondary font-semibold">4 Chains Ready</span>
              </div>
            </>
          ) : (
            <>
              <div className="p-4 rounded-xl bg-white/5 border border-secondary/30 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[12px] uppercase tracking-wider text-secondary font-medium">
                    Active Address ({wallet.network})
                  </p>
                  <p className="font-mono text-[15px] text-white mt-1">
                    {wallet.address ? formatAddress(wallet.address) : ""}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => wallet.address && handleCopyText(wallet.address, "Wallet address")}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-secondary/15 hover:bg-secondary/25 text-secondary text-[13px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy
                </button>
              </div>

              <div>
                <p className="text-[13px] text-dimWhite mb-3 font-medium">Switch Active Chain</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {supportedNetworks.map((net) => {
                    const isActive = wallet.network === net.name;
                    return (
                      <button
                        key={net.name}
                        type="button"
                        onClick={() => handleSwitchNetwork(net.name)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                          isActive
                            ? "bg-secondary/15 border-secondary text-white"
                            : "bg-white/5 border-white/10 text-dimWhite hover:border-white/30 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-[14px]">{net.name}</span>
                          {isActive && (
                            <Check className="w-4 h-4 text-secondary" aria-hidden="true" />
                          )}
                        </div>
                        <p className="text-[12px] text-dimWhite mt-1">
                          {net.avgLatency} • Gas {net.gasEstimate}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleDisconnect}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-p1nk/15 hover:bg-p1nk/25 border border-p1nk/40 text-white font-medium text-[14px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-p1nk"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                Disconnect Wallet
              </button>
            </>
          )}
        </div>
      )}

      {/* GET STARTED / EARLY ACCESS MODAL */}
      {activeModal === "get-started" && (
        <div className="space-y-5">
          {earlyAccessEmail ? (
            <div className="p-5 rounded-xl bg-secondary/10 border border-secondary/40 space-y-3">
              <div className="flex items-center gap-2 text-secondary font-semibold">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
                <span>You&apos;re on the Priority Allowlist</span>
              </div>
              <p className="text-[14px] text-dimWhite leading-relaxed">
                Registered for <span className="text-white font-medium">{earlyAccessName}</span> (
                {earlyAccessEmail}) on{" "}
                <span className="text-secondary font-medium">{earlyAccessChain}</span>. Connect your
                wallet anytime to preview live network switching.
              </p>
              <button
                type="button"
                onClick={() => dispatch(openModal({ modal: "wallet" }))}
                className="mt-2 py-2.5 px-5 rounded-lg bg-blue-gradient text-primary font-semibold text-[14px] hover:opacity-95 transition-opacity cursor-pointer"
              >
                Open Multi-Chain Wallet
              </button>
            </div>
          ) : (
            <form onSubmit={handleEarlyAccessSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="ea-name"
                  className="block text-[13px] font-medium text-dimWhite mb-1.5"
                >
                  Full Name or Handle
                </label>
                <input
                  id="ea-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Nova"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-secondary text-white placeholder:text-white/35 text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary/40"
                />
              </div>

              <div>
                <label
                  htmlFor="ea-email"
                  className="block text-[13px] font-medium text-dimWhite mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="ea-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@web3mail.io"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 focus:border-secondary text-white placeholder:text-white/35 text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary/40"
                />
              </div>

              <div>
                <label
                  htmlFor="ea-chain"
                  className="block text-[13px] font-medium text-dimWhite mb-1.5"
                >
                  Primary Network Interest
                </label>
                <select
                  id="ea-chain"
                  value={chain}
                  onChange={(e) => setChain(e.target.value as ChainNetwork)}
                  className="w-full px-4 py-3 rounded-xl bg-[#24113b] border border-white/15 focus:border-secondary text-white text-[15px] focus:outline-none focus:ring-2 focus:ring-secondary/40"
                >
                  {supportedNetworks.map((net) => (
                    <option key={net.name} value={net.name}>
                      {net.name} ({net.avgLatency} finality)
                    </option>
                  ))}
                </select>
              </div>

              {formError && (
                <p className="text-[13px] text-p1nk font-medium" role="alert">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-blue-gradient text-primary font-poppins font-semibold text-[16px] hover:shadow-[0_0_24px_rgba(0,246,255,0.4)] transition-all cursor-pointer"
              >
                Request Early Access
              </button>
            </form>
          )}
        </div>
      )}

      {/* DETAILS / ARCHITECTURE MODAL */}
      {activeModal === "details" && (
        <div className="space-y-5">
          <p className="text-[15px] text-dimWhite leading-relaxed">
            Every transaction executed on Mochrks is recorded immutably across distributed validator
            nodes. Anyone can independently verify ledger state, liquidity reserves, and cross-chain
            proofs in real time.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <ShieldCheck className="w-5 h-5 text-secondary mb-2" aria-hidden="true" />
              <h4 className="font-semibold text-[15px] text-white">Public Ledger Auditability</h4>
              <p className="text-[13px] text-dimWhite mt-1">
                Inspect wallet history and cryptographic Merkle proofs across 4 major blockchains.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <Layers className="w-5 h-5 text-p1nk mb-2" aria-hidden="true" />
              <h4 className="font-semibold text-[15px] text-white">Zero Single Point of Failure</h4>
              <p className="text-[13px] text-dimWhite mt-1">
                1,240+ geo-distributed nodes maintain consensus with 99.99% uptime.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => dispatch(openModal({ modal: "wallet" }))}
              className="flex-1 min-w-[160px] h-12 inline-flex items-center justify-center px-5 rounded-xl bg-blue-gradient border border-transparent text-primary font-semibold text-[14px] hover:opacity-95 transition-opacity cursor-pointer"
            >
              Connect Wallet
            </button>
            <button
              type="button"
              onClick={() => dispatch(openModal({ modal: "get-started" }))}
              className="flex-1 min-w-[160px] h-12 inline-flex items-center justify-center px-5 rounded-xl border border-white/25 hover:border-secondary text-white hover:text-secondary font-medium text-[14px] transition-colors cursor-pointer"
            >
              Join Early Access
            </button>
          </div>
        </div>
      )}

      {/* DOWNLOAD MOBILE WALLET MODAL */}
      {activeModal === "download" && (
        <div className="space-y-5">
          <div className="flex gap-2 p-1 rounded-xl bg-white/5 border border-white/10">
            <button
              type="button"
              onClick={() => setDownloadTabOverride("ios")}
              className={`flex-1 py-2.5 rounded-lg text-[14px] font-medium transition-colors cursor-pointer ${
                activeDownloadTab === "ios"
                  ? "bg-secondary text-primary font-semibold"
                  : "text-dimWhite hover:text-white"
              }`}
            >
              App Store (iOS)
            </button>
            <button
              type="button"
              onClick={() => setDownloadTabOverride("android")}
              className={`flex-1 py-2.5 rounded-lg text-[14px] font-medium transition-colors cursor-pointer ${
                activeDownloadTab === "android"
                  ? "bg-secondary text-primary font-semibold"
                  : "text-dimWhite hover:text-white"
              }`}
            >
              Google Play (Android)
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="w-28 h-28 shrink-0 rounded-xl bg-white text-primary flex flex-col items-center justify-center p-2 shadow-lg">
              <QrCode className="w-16 h-16" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-wider mt-1">
                {activeDownloadTab === "ios" ? "iOS v2.4" : "APK v2.4"}
              </span>
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 text-secondary text-[13px] font-medium">
                <Smartphone className="w-4 h-4" aria-hidden="true" />
                <span>
                  {activeDownloadTab === "ios"
                    ? "Requires iOS 15.0 or later"
                    : "Requires Android 10 or later"}
                </span>
              </div>
              <p className="text-[14px] text-dimWhite leading-relaxed">
                Biometric signing, instant cross-chain swaps, and real-time NFT gallery synced
                across Ethereum, Polygon, Arbitrum, and Solana.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handleCopyText(
                activeDownloadTab === "ios"
                  ? "https://mochrks.app/download/ios"
                  : "https://mochrks.app/download/android",
                `${activeDownloadTab === "ios" ? "App Store" : "Google Play"} link`
              )
            }
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-blue-gradient text-primary font-semibold text-[15px] hover:shadow-[0_0_24px_rgba(0,246,255,0.4)] transition-all cursor-pointer"
          >
            <Copy className="w-4 h-4" aria-hidden="true" />
            Copy {activeDownloadTab === "ios" ? "App Store" : "Google Play"} Link
          </button>
        </div>
      )}

      {/* PILLAR DETAIL MODAL */}
      {activeModal === "pillar" && pillar && (
        <div className="space-y-5">
          <p className="text-[15px] text-dimWhite leading-relaxed">{pillar.summary}</p>

          <div className="grid grid-cols-3 gap-3">
            {pillar.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-3 rounded-xl bg-white/5 border border-secondary/25 text-center"
              >
                <p className="font-poppins font-bold text-[18px] sm:text-[20px] text-secondary">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-[12px] text-dimWhite mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-2.5">
            {pillar.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] text-white/90">
                <Check className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => dispatch(openModal({ modal: "get-started" }))}
            className="w-full py-3 px-5 rounded-xl bg-blue-gradient text-primary font-semibold text-[15px] hover:opacity-95 transition-opacity cursor-pointer"
          >
            Start Building with {pillar.title}
          </button>
        </div>
      )}

      {/* FOOTER COMMUNITY / LEGAL INFO MODAL */}
      {activeModal === "info" && (
        <div className="space-y-5">
          <p className="text-[15px] text-dimWhite leading-relaxed">{modalPayload?.summary}</p>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-[13px] text-dimWhite">
            Have protocol or partnership inquiries? Reach out via our community channels in the
            footer or request early access to connect with our engineering team.
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="h-11 min-w-[128px] inline-flex items-center justify-center px-5 rounded-xl border border-white/20 hover:border-secondary text-white hover:text-secondary text-[14px] font-medium transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => dispatch(openModal({ modal: "get-started" }))}
              className="h-11 min-w-[128px] inline-flex items-center justify-center px-5 rounded-xl bg-blue-gradient border border-transparent text-primary text-[14px] font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default ActionModals;
