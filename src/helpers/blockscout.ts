import type { Network } from "@/types";
import type { Tx } from "@/types/blockscout";

export const getEtherscanUrl = (chain: Network) => {
  if (chain === "ETH_MAINNET") {
    return "https://etherscan.io/";
  }

  return "https://etherscan.io/";
};

function shortAddr(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

export const displayAddress = (a: Tx["from"] | Tx["to"]) => {
  return a.ens_domain_name ?? a.name ?? shortAddr(a.hash);
};

export const formatTokenAmount = (
  raw: string | null | undefined,
  decimals: string | null | undefined,
) => {
  if (!(raw && decimals)) return "Unknown";
  const value = BigInt(raw);
  const d = BigInt(10) ** BigInt(decimals);
  return Number(value) / Number(d);
};

export const inferAction = (tx: Tx) => {
  if (tx.result !== "success" || tx.status === "error") {
    return { color: 0xed4245, title: "❌ Transaction Failed" };
  }

  // biome-ignore lint/style/useExplicitLengthCheck: safe to assume
  if (tx.token_transfers?.length) {
    const t = tx.token_transfers[0];

    if (tx.method?.toLowerCase().includes("claim")) {
      return { color: 0x57f287, title: `🎁 ${t.token.symbol} Claim` };
    }

    if (t.type === "token_transfer") {
      return { color: 0x5865f2, title: `📤 ${t.token.symbol} Transfer` };
    }

    if (t.type === "token_minting") {
      return { color: 0x57f287, title: `🪙 ${t.token.symbol} Minted` };
    }
  }

  if (tx.transaction_types.includes("contract_creation")) {
    return { color: 0xfaa61a, title: "🏗 Contract Deployed" };
  }

  return { color: 0x7289da, title: "🔁 Contract Interaction" };
};

export const getTransactionInfo = async (txHash: string, chain: Network) => {
  const url = (() => {
    if (chain === "ETH_MAINNET") {
      return `https://eth.blockscout.com/api/v2/transactions/${txHash}`;
    }
    return `https://eth.blockscout.com/api/v2/transactions/${txHash}`;
  })();

  const response = await fetch(url);
  const data = (await response.json()) as Tx;
  return data;
};
