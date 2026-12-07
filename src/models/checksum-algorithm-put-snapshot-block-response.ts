import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The algorithm used by Amazon EBS to generate the checksum. */
export const ChecksumAlgorithmPutSnapshotBlockResponse = {
  Sha256: "SHA256",
} as const;
export type ChecksumAlgorithmPutSnapshotBlockResponse =
  | (typeof ChecksumAlgorithmPutSnapshotBlockResponse)[keyof typeof ChecksumAlgorithmPutSnapshotBlockResponse]
  | (string & {});

export const checksumAlgorithmPutSnapshotBlockResponseSchema: EnumSchema<ChecksumAlgorithmPutSnapshotBlockResponse> =
  s.enumOf<ChecksumAlgorithmPutSnapshotBlockResponse>(ChecksumAlgorithmPutSnapshotBlockResponse);
