import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSnapshotnotfoundSchema, type ReasonSnapshotnotfound } from "./reason-snapshotnotfound.js";

export type ResourceNotFoundException = {
  message?: string;
  /** The reason for the exception. */
  reason?: ReasonSnapshotnotfound;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionSchema: Schema<ResourceNotFoundException> =
  s.object<ResourceNotFoundException>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonSnapshotnotfoundSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
