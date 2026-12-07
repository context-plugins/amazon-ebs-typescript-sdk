import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the exception. */
export const ReasonDependencyservicequotaexceeded = {
  DependencyServiceQuotaExceeded: "DEPENDENCY_SERVICE_QUOTA_EXCEEDED",
} as const;
export type ReasonDependencyservicequotaexceeded =
  | (typeof ReasonDependencyservicequotaexceeded)[keyof typeof ReasonDependencyservicequotaexceeded]
  | (string & {});

export const reasonDependencyservicequotaexceededSchema: EnumSchema<ReasonDependencyservicequotaexceeded> =
  s.enumOf<ReasonDependencyservicequotaexceeded>(ReasonDependencyservicequotaexceeded);
