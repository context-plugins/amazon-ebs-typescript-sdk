import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonAccountthrottledSchema, type ReasonAccountthrottled } from "./reason-accountthrottled.js";

export type RequestThrottledExceptionError = {
  message?: string;
  /** The reason for the exception. */
  reason?: ReasonAccountthrottled;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requestThrottledExceptionErrorSchema: Schema<RequestThrottledExceptionError> =
  s.object<RequestThrottledExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonAccountthrottledSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
