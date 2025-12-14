import { z } from "zod";

const AddressHash = z.string();
const IntegerString = z.string();
const IntegerStringNullable = z.string();
const FullHash = z.string();
const FloatStringNullable = z.string();
const MethodNameNullable = z.string();
const HexString = z.string();
const TimestampNullable = z.string();
const URLNullable = z.string();

const Fee = z.object({
  type: z.enum(["maximum", "actual"]),
  value: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
});

const Implementation = z.object({
  address_hash: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  name: z.string().nullable(),
});
const MetadataTag = z.object({
  meta: z.object({}).partial().loose(),
  name: z.string(),
  ordinal: z.number().int(),
  slug: z.string(),
  tagType: z.string(),
});
const Metadata = z.object({ tags: z.array(MetadataTag) });
const Tag = z.object({
  address_hash: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  display_name: z.string(),
  label: z.string(),
});

const ProxyType = z.enum([
  "eip1167",
  "eip1967",
  "eip1822",
  "eip1967_oz",
  "eip1967_beacon",
  "master_copy",
  "basic_implementation",
  "basic_get_implementation",
  "comptroller",
  "eip2535",
  "clone_with_immutable_arguments",
  "eip7702",
  "resolved_delegate_proxy",
  "erc7760",
]);
const WatchlistName = z.object({ display_name: z.string(), label: z.string() });

const Address = z.object({
  ens_domain_name: z.string().nullable(),
  hash: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  implementations: z.array(Implementation),
  is_contract: z.boolean().nullable(),
  is_scam: z.boolean(),
  is_verified: z.boolean().nullable(),
  metadata: Metadata.nullable(),
  name: z.string().nullable(),
  private_tags: z.array(Tag).optional(),
  proxy_type: ProxyType.nullable(),
  public_tags: z.array(Tag).optional(),
  reputation: z.enum(["ok", "scam"]),
  watchlist_names: z.array(WatchlistName).optional(),
});

const SignedAuthorization = z.object({
  address_hash: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  authority: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  chain_id: z.number().int(),
  nonce: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
  r: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
  s: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
  status: z
    .enum(["ok", "invalid_chain_id", "invalid_signature", "invalid_nonce"])
    .nullable(),
  v: z.number().int(),
});

const DecodedInput = z.object({
  method_call: z.string().nullable(),
  method_id: z.string().nullable(),
  parameters: z.array(
    z
      .object({
        name: z.string(),
        type: z.string(),
        value: z.union([
          z.object({}).partial().loose(),
          z.array(
            z.union([
              z.object({}).partial().loose(),
              z.array(z.string()),
              z.string(),
            ]),
          ),
          z.string(),
        ]),
      })
      .partial(),
  ),
});

const Type = z.enum(["ERC-20", "ERC-721", "ERC-1155", "ERC-404"]);

const Token = z.object({
  address_hash: AddressHash.regex(/^0x([A-Fa-f0-9]{40})$/),
  bridge_type: z.enum(["omni", "amb"]).nullish(),
  circulating_market_cap: FloatStringNullable.regex(
    /^([1-9][0-9]*|0)(\.[0-9]+)?$/,
  ).nullable(),
  decimals: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  exchange_rate: FloatStringNullable.regex(
    /^([1-9][0-9]*|0)(\.[0-9]+)?$/,
  ).nullable(),
  foreign_address: z
    .string()
    .regex(/^0x([A-Fa-f0-9]{40})$/)
    .nullish(),
  holders_count: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  icon_url: URLNullable.url().nullable(),
  name: z.string().nullable(),
  origin_chain_id: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullish(),
  reputation: z.enum(["ok", "scam"]).nullable(),
  symbol: z.string().nullable(),
  total_supply: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  type: Type.nullable(),
  volume_24h: FloatStringNullable.regex(
    /^([1-9][0-9]*|0)(\.[0-9]+)?$/,
  ).nullable(),
});

const TokenInstance = z.object({
  animation_url: URLNullable.url().nullable(),
  external_app_url: URLNullable.url().nullable(),
  id: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
  image_url: URLNullable.url().nullable(),
  is_unique: z.boolean().nullable(),
  media_type: z.string().nullable(),
  media_url: URLNullable.url().nullable(),
  metadata: z.object({}).partial().loose().nullable(),
  owner: Address.nullable(),
  thumbnails: z
    .object({
      "60x60": z.string().url().optional(),
      "250x250": z.string().url().optional(),
      "500x500": z.string().url().optional(),
      original: z.string().url(),
    })
    .loose()
    .nullable(),
  token: Token.nullable(),
  token_type: Type.nullish(),
  value: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullish(),
});

const TotalERC721 = z.object({
  token_id: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  token_instance: TokenInstance.nullable(),
});

export type TotalErc721 = z.infer<typeof TotalERC721>;
export type TotalErc1155 = z.infer<typeof TotalERC1155>;
export type Total = z.infer<typeof Total>;
const TotalERC1155 = z.object({
  decimals: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  token_id: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  token_instance: TokenInstance.nullable(),
  value: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
});
const Total = z.object({
  decimals: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  value: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
});

const TokenTransfer = z.object({
  block_hash: FullHash.regex(/^0x([A-Fa-f0-9]{64})$/),
  block_number: z.number().int(),
  from: Address,
  log_index: z.number().int(),
  method: MethodNameNullable.nullable(),
  timestamp: TimestampNullable.datetime({ offset: true }).nullable(),
  to: Address,
  token: Token,
  token_type: Type,
  total: z.union([TotalERC721, TotalERC1155, Total]).nullable(),
  transaction_hash: FullHash.regex(/^0x([A-Fa-f0-9]{64})$/),
  type: z.enum([
    "token_burning",
    "token_minting",
    "token_spawning",
    "token_transfer",
  ]),
});

export const TransactionResponseSchema = z.object({
  actions: z
    .array(
      z.object({
        data: z.object({}).partial().loose(),
        protocol: z.enum([
          "uniswap_v3",
          "opensea_v1_1",
          "wrapping",
          "approval",
          "zkbob",
          "aave_v3",
        ]),
        type: z.enum([
          "mint_nft",
          "mint",
          "burn",
          "collect",
          "swap",
          "sale",
          "cancel",
          "transfer",
          "wrap",
          "unwrap",
          "approve",
          "revoke",
          "withdraw",
          "deposit",
          "borrow",
          "supply",
          "repay",
          "flash_loan",
          "enable_collateral",
          "disable_collateral",
          "liquidation_call",
        ]),
      }),
    )
    .nullable(),
  authorization_list: z.array(SignedAuthorization).nullable(),
  base_fee_per_gas:
    IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  blob_gas_price: IntegerString.regex(/^-?([1-9][0-9]*|0)$/).optional(),
  blob_gas_used: IntegerString.regex(/^-?([1-9][0-9]*|0)$/).optional(),
  blob_versioned_hashes: z.array(FullHash).optional(),
  block_number: z.number().int().nullable(),
  burnt_blob_fee: IntegerString.regex(/^-?([1-9][0-9]*|0)$/).optional(),
  confirmation_duration: z.array(z.number().int().gte(0)).max(2),
  confirmations: z.number().int().gte(0),
  created_contract: Address.nullable(),
  decoded_input: DecodedInput.nullable(),
  exchange_rate: FloatStringNullable.regex(
    /^([1-9][0-9]*|0)(\.[0-9]+)?$/,
  ).nullable(),
  fee: Fee,
  from: Address,
  gas_limit: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
  gas_price: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  gas_used: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  has_error_in_internal_transactions: z.boolean().nullable(),
  hash: FullHash.regex(/^0x([A-Fa-f0-9]{64})$/),
  historic_exchange_rate: FloatStringNullable.regex(
    /^([1-9][0-9]*|0)(\.[0-9]+)?$/,
  ).nullable(),
  is_pending_update: z.boolean().nullable(),
  max_fee_per_blob_gas: IntegerString.regex(/^-?([1-9][0-9]*|0)$/).optional(),
  max_fee_per_gas:
    IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  max_priority_fee_per_gas:
    IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  method: MethodNameNullable.nullable(),
  nonce: z.number().int().gte(0),
  position: z.number().int().gte(0).nullable(),
  priority_fee: IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  raw_input: HexString.regex(/^0x([A-Fa-f0-9]*)$/),
  result: z.union([
    z.enum([
      "pending",
      "awaiting_internal_transactions",
      "success",
      "dropped/replaced",
    ]),
    z.string(),
  ]),
  revert_reason: z
    .union([
      DecodedInput,
      z.object({ raw: z.union([HexString, z.string()]).nullable() }),
    ])
    .nullable(),
  status: z.enum(["ok", "error"]).nullable(),
  timestamp: TimestampNullable.datetime({ offset: true }).nullable(),
  to: Address,
  token_transfers: z.array(TokenTransfer).nullable(),
  token_transfers_overflow: z.boolean().nullable(),
  transaction_burnt_fee:
    IntegerStringNullable.regex(/^-?([1-9][0-9]*|0)$/).nullable(),
  transaction_tag: z.string().nullable(),
  transaction_types: z.array(
    z.enum([
      "coin_transfer",
      "contract_call",
      "contract_creation",
      "rootstock_bridge",
      "rootstock_remasc",
      "token_creation",
      "token_transfer",
      "blob_transaction",
      "set_code_transaction",
    ]),
  ),
  type: z.number().int().nullable(),
  value: IntegerString.regex(/^-?([1-9][0-9]*|0)$/),
});

export type Tx = z.infer<typeof TransactionResponseSchema>;
