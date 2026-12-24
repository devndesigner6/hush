import { apiOk, newRequestId, API_VERSION } from "@/lib/partnersApi";
import { MAINNET_ENABLED } from "@/lib/networks";

export const dynamic = "force-dynamic";

/** The Hush API index. Needs no key; every other v1 endpoint does. */
export async function GET() {
  return apiOk(
    {
      name: "Hush API",
      version: API_VERSION,
      docs: "https://usehushpay.xyz/docs/partners",
      // Mainnet takes live keys, the testnets test keys; until a mainnet pool is in, it is the testnets alone.
      auth: MAINNET_ENABLED
        ? "Authorization: Bearer hush_live_... on mainnet, hush_test_... on testnet (keys from https://usehushpay.xyz/partners)"
        : "Authorization: Bearer hush_test_... (keys from https://usehushpay.xyz/partners)",
      testnet: !MAINNET_ENABLED,
      // Hush adds no partner fee itself: a partner's interface fee is a private payment its own app sends (relay { partnerFee }).
      charged: false,
      endpoints: [
        { method: "GET", path: "/api/v1/me", what: "The partner and key behind your key" },
        { method: "GET", path: "/api/v1/relay", what: "Relay readiness per network" },
        { method: "POST", path: "/api/v1/relay", what: "Submit a proven private payment, cash out, private swap (or its refund or exit) or payment message, attributed to you" },
        { method: "GET", path: "/api/v1/swaps", what: "Private swaps per network: router, assets, earlier routers kept for refunds" },
        { method: "POST", path: "/api/v1/swaps/quote", what: "Quote a private swap (read only): price, route, and anything that would stop it" },
        { method: "POST", path: "/api/v1/deposits", what: "Attribute a deposit your app made, by transaction hash" },
        { method: "GET", path: "/api/v1/activity", what: "Your attributed volume and the fees you charged" },
        { method: "GET", path: "/api/v1/vaults", what: "Vault status on every network" },
        { method: "GET", path: "/api/v1/vaults/{network}", what: "Vault status on one network" },
        { method: "GET", path: "/api/v1/vaults/{network}/leaves", what: "The vault's public leaf list, to rebuild the tree" },
        { method: "POST", path: "/api/v1/proofs/verify", what: "Check a hushfunds1, hushpay1, hushroll1 or hushbal1 proof (gloamdisc1 is never ok)" },
        { method: "POST", path: "/api/v1/payment-requests", what: "Make a payment request link" },
        { method: "GET", path: "/api/v1/stats", what: "Public vault figures, as on /transparency" },
      ],
    },
    { requestId: newRequestId() }
  );
}
