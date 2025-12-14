// import type { RESTPostAPIWebhookWithTokenJSONBody } from "discord-api-types/v10";

import type {
  APIEmbed,
  RESTPostAPIWebhookWithTokenJSONBody,
} from "discord-api-types/v10";

import {
  displayAddress,
  formatTokenAmount,
  getEtherscanUrl,
  getTransactionInfo,
  inferAction,
} from "@/helpers/blockscout";
import type { AddressActivityWebhook } from "@/types";
import type { Total } from "@/types/blockscout";

export const buildAlertsMessage = async (data: AddressActivityWebhook) => {
  const embed = await buildTransactionEmbed(data);

  return {
    avatar_url:
      "https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png",
    embeds: [embed],
    username: "Onchain Alerts",
  } satisfies RESTPostAPIWebhookWithTokenJSONBody;
};

export const buildTransactionEmbed = async (
  data: AddressActivityWebhook,
): Promise<APIEmbed> => {
  const txHash = data.event.activity[0].hash;
  const network = data.event.network;
  if (!txHash) throw new Error("Missing transaction hash");
  const tx = await getTransactionInfo(txHash, network);

  const { title, color } = inferAction(tx);

  const fields: APIEmbed["fields"] = [];

  // === Primary Token Transfer ===
  const transfer = tx.token_transfers?.[0];
  if (transfer) {
    const amount =
      transfer.token_type === "ERC-20"
        ? formatTokenAmount(
            (transfer.total as Total)?.value ?? null,
            (transfer.total as Total)?.decimals ?? null,
          )
        : ((transfer.total as Total)?.value ?? "1");

    fields.push(
      {
        inline: true,
        name: "Asset",
        value: `**${transfer.token.symbol ?? "Token"}**`,
      },
      {
        inline: true,
        name: "Amount",
        value: `**${amount}**`,
      },
      {
        inline: true,
        name: "From",
        value: `[${displayAddress(transfer.from)}](${getEtherscanUrl(data.event.network)}${transfer.from.hash})`,
      },
      {
        inline: true,
        name: "To",
        value: `[${displayAddress(transfer.to)}](${getEtherscanUrl(data.event.network)}${transfer.to.hash})`,
      },
    );
  }

  // === Contract / Protocol ===
  // biome-ignore lint/style/useExplicitLengthCheck: safe
  if (tx.to.metadata?.tags?.length) {
    const proto = tx.to.metadata.tags.find((t) => t.tagType === "protocol");
    if (proto) {
      fields.push({
        inline: true,
        name: "Protocol",
        value: proto.name,
      });
    }
  }

  // === Gas Fee ===
  if (tx.fee?.value) {
    fields.push({
      inline: true,
      name: "Fee (ETH)",
      value: `${Number(tx.fee.value) / 1e18}`,
    });
  }

  // === Confirmations ===
  fields.push({
    inline: true,
    name: "Confirmations",
    value: `${tx.confirmations}`,
  });

  return {
    color,
    description: `${displayAddress(tx.from)} executed a transaction`,
    fields,
    timestamp: tx.timestamp ?? undefined,
    title,
    url: `${getEtherscanUrl(data.event.network)}${tx.hash}`,
  };
};
