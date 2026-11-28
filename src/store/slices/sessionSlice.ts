import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ChainNetwork, WalletProvider, WalletState } from "../../types";

interface SessionState {
  wallet: WalletState;
  earlyAccessEmail: string | null;
  earlyAccessName: string | null;
  earlyAccessChain: ChainNetwork | null;
}

const DEMO_ADDRESSES: Record<WalletProvider, string> = {
  MetaMask: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  Phantom: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  WalletConnect: "0x4B0897b0513fdC7C541B6d9D7E929C4e5364D2dB",
  "Coinbase Wallet": "0x95222290DD7278Aa3Ddd389Cc1E1d165CC4BAfe5",
};

const initialState: SessionState = {
  wallet: {
    isConnected: false,
    address: null,
    network: "Ethereum",
    provider: null,
  },
  earlyAccessEmail: null,
  earlyAccessName: null,
  earlyAccessChain: null,
};

const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    connectWallet(
      state,
      action: PayloadAction<{ provider: WalletProvider; network?: ChainNetwork }>
    ) {
      const { provider, network } = action.payload;
      state.wallet = {
        isConnected: true,
        address: DEMO_ADDRESSES[provider],
        network: network ?? (provider === "Phantom" ? "Solana" : state.wallet.network),
        provider,
      };
    },
    disconnectWallet(state) {
      state.wallet = {
        isConnected: false,
        address: null,
        network: "Ethereum",
        provider: null,
      };
    },
    switchNetwork(state, action: PayloadAction<ChainNetwork>) {
      state.wallet.network = action.payload;
    },
    submitEarlyAccess(
      state,
      action: PayloadAction<{ name: string; email: string; chain: ChainNetwork }>
    ) {
      state.earlyAccessName = action.payload.name;
      state.earlyAccessEmail = action.payload.email;
      state.earlyAccessChain = action.payload.chain;
    },
  },
});

export const { connectWallet, disconnectWallet, switchNetwork, submitEarlyAccess } =
  sessionSlice.actions;

export default sessionSlice.reducer;
