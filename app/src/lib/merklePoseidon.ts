/**
 * Poseidon incremental Merkle tree. Now sourced from @usehushpay/sdk. Re-exported
 * here so existing app imports keep working. See packages/sdk/src/merkle.ts.
 */
export {
  MERKLE_DEPTH,
  IncrementalMerkleTreePoseidon,
  pathToCircomInput,
} from "@usehushpay/sdk";
export type { PoseidonMerklePath } from "@usehushpay/sdk";
