import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the exception. */
export const ReasonSnapshotnotfound = {
  SnapshotNotFound: "SNAPSHOT_NOT_FOUND",
  GrantNotFound: "GRANT_NOT_FOUND",
  DependencyResourceNotFound: "DEPENDENCY_RESOURCE_NOT_FOUND",
  ImageNotFound: "IMAGE_NOT_FOUND",
} as const;
export type ReasonSnapshotnotfound =
  | (typeof ReasonSnapshotnotfound)[keyof typeof ReasonSnapshotnotfound]
  | (string & {});

export const reasonSnapshotnotfoundSchema: EnumSchema<ReasonSnapshotnotfound> =
  s.enumOf<ReasonSnapshotnotfound>(ReasonSnapshotnotfound);
