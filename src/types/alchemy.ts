import type { Address, Hex } from "viem";

export interface AddressActivityWebhook {
  webhookId: string;
  id: string;
  createdAt: string; // ISO timestamp
  type: "ADDRESS_ACTIVITY";
  event: AddressActivityEvent;
}

export interface AddressActivityEvent {
  network: Network;
  activity: AddressActivity[];
}

export type Network = "ETH_MAINNET";

export interface AddressActivity {
  blockNum: Hex;
  hash: Hex;

  fromAddress: Address;
  toAddress: Address;

  /** Converted asset value (already decimal-adjusted) */
  value?: number;

  /** Present for ERC721 transfers */
  erc721TokenId: Hex | null;

  /** Present for ERC1155 transfers */
  erc1155Metadata: ERC1155Metadata[] | null;

  asset: string | null;

  category: TransferCategory;

  rawContract: RawContract | null;

  /** Internal transfer trace ID */
  typeTraceAddress: string | null;

  log: EvmLog | null;
}

export type TransferCategory =
  | "external"
  | "internal"
  | "erc20"
  | "erc721"
  | "erc1155"
  | "token";

export interface RawContract {
  rawValue: Hex;
  address: Address;
  decimals: number | null;
}

export interface EvmLog {
  address: Address;

  topics: Hex[];

  data: Hex;

  blockNumber: Hex;
  transactionHash: Hex;
  transactionIndex: Hex;

  blockHash: Hex;
  logIndex: Hex;

  removed: boolean;
}

export interface ERC1155Metadata {
  tokenId: Hex;
  value: Hex;
}
