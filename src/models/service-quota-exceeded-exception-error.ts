import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reasonDependencyservicequotaexceededSchema,
  type ReasonDependencyservicequotaexceeded,
} from "./reason-dependencyservicequotaexceeded.js";

export type ServiceQuotaExceededExceptionError = {
  message?: string;
  /** The reason for the exception. */
  reason?: ReasonDependencyservicequotaexceeded;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceQuotaExceededExceptionErrorSchema: Schema<ServiceQuotaExceededExceptionError> =
  s.object<ServiceQuotaExceededExceptionError>(
    {
      message: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonDependencyservicequotaexceededSchema)),
      _keysMap: {
        message: "Message",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
